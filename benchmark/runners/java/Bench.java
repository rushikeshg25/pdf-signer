import java.io.*;
import java.nio.file.*;
import java.security.*;
import java.security.cert.X509Certificate;
import java.util.*;
import java.util.concurrent.*;
import org.bouncycastle.asn1.ASN1ObjectIdentifier;
import org.bouncycastle.cms.*;
import org.bouncycastle.cms.jcajce.*;
import org.bouncycastle.operator.jcajce.*;
import org.bouncycastle.cert.jcajce.JcaCertStore;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.interactive.digitalsignature.*;
import org.openpdf.text.pdf.*;

/** Same persistent-process, file-to-file workload for both Java PDF engines. */
public class Bench {
    static PrivateKey key;
    static X509Certificate cert;
    static String engine;
    static final int RESERVED = 16384;

    static byte[] cms(InputStream input) throws Exception {
        CMSSignedDataGenerator gen = new CMSSignedDataGenerator();
        gen.addSignerInfoGenerator(new JcaSignerInfoGeneratorBuilder(
            new JcaDigestCalculatorProviderBuilder().build()).build(
                new JcaContentSignerBuilder("SHA256withRSA").setProvider("SunRsaSign").build(key), cert));
        gen.addCertificates(new JcaCertStore(List.of(cert)));
        CMSTypedData data = new CMSTypedData() {
            public ASN1ObjectIdentifier getContentType() { return new ASN1ObjectIdentifier("1.2.840.113549.1.7.1"); }
            public Object getContent() { return input; }
            public void write(OutputStream out) throws IOException { input.transferTo(out); }
        };
        return gen.generate(data, false).getEncoded();
    }

    static void sign(Path src, Path dst) throws Exception {
        if (engine.equals("pdfbox")) {
            try (PDDocument doc = Loader.loadPDF(src.toFile()); OutputStream out = Files.newOutputStream(dst);
                 SignatureOptions opts = new SignatureOptions()) {
                PDSignature sig = new PDSignature();
                sig.setFilter(PDSignature.FILTER_ADOBE_PPKLITE);
                sig.setSubFilter(PDSignature.SUBFILTER_ADBE_PKCS7_DETACHED);
                sig.setName("PDF Benchmark TEST ONLY");
                sig.setSignDate(Calendar.getInstance());
                opts.setPreferredSignatureSize(RESERVED);
                doc.addSignature(sig, stream -> {
                    try { return cms(stream); } catch (Exception e) { throw new IOException(e); }
                }, opts);
                doc.saveIncremental(out);
            }
        } else if (engine.equals("openpdf")) {
            PdfReader reader = new PdfReader(src.toString());
            try (OutputStream out = Files.newOutputStream(dst)) {
                PdfStamper stamper = PdfStamper.createSignature(reader, out, null, null, true);
                PdfSignatureAppearance appearance = stamper.getSignatureAppearance();
                PdfSignature sig = new PdfSignature(PdfName.ADOBE_PPKLITE, PdfName.ADBE_PKCS7_DETACHED);
                sig.setDate(new PdfDate());
                sig.setName("PDF Benchmark TEST ONLY");
                appearance.setCryptoDictionary(sig);
                appearance.preClose(Map.of(PdfName.CONTENTS, RESERVED * 2 + 2));
                byte[] signed;
                try (InputStream input = appearance.getRangeStream()) { signed = cms(input); }
                if (signed.length > RESERVED) throw new IOException("Signature exceeds reserved space");
                PdfDictionary update = new PdfDictionary();
                update.put(PdfName.CONTENTS, new PdfString(Arrays.copyOf(signed, RESERVED)).setHexWriting(true));
                appearance.close(update);
            } finally { reader.close(); }
        } else { throw new IllegalArgumentException(engine); }
    }

    static List<Double> phase(ExecutorService pool, Path[] files, Path out, int workers, double seconds) throws Exception {
        CountDownLatch ready = new CountDownLatch(workers), start = new CountDownLatch(1);
        long[] deadline = new long[1];
        List<Future<List<Double>>> futures = new ArrayList<>();
        for (int w = 0; w < workers; w++) {
            final int worker = w;
            futures.add(pool.submit(() -> {
                List<Double> times = new ArrayList<>();
                ready.countDown(); start.await();
                int n = worker;
                while (System.nanoTime() < deadline[0]) {
                    Path src = files[n++ % files.length];
                    Path dst = out.resolve(worker + "-" + src.getFileName());
                    long t = System.nanoTime();
                    sign(src, dst);
                    times.add((System.nanoTime() - t) / 1e6);
                }
                return times;
            }));
        }
        ready.await();
        long begin = System.nanoTime();
        deadline[0] = begin + (long)(seconds * 1e9);
        start.countDown();
        List<Double> all = new ArrayList<>();
        for (Future<List<Double>> f : futures) all.addAll(f.get());
        elapsed = (System.nanoTime() - begin) / 1e9;
        return all;
    }
    static double elapsed;
    static double percentile(List<Double> values, double p) {
        return values.get(Math.min(values.size()-1, (int)Math.ceil(values.size()*p)-1));
    }
    public static void main(String[] args) throws Exception {
        engine = args[0];
        Path corpus = Path.of(args[1]), keys = Path.of(args[2]), out = Path.of(args[3]);
        int workers = Integer.parseInt(args[4]);
        double warm = Double.parseDouble(args[5]), duration = Double.parseDouble(args[6]);
        Files.createDirectories(out);
        KeyStore store = KeyStore.getInstance("PKCS12");
        try (InputStream in = Files.newInputStream(keys.resolve("identity.p12"))) { store.load(in, "benchmark-test-only".toCharArray()); }
        key = (PrivateKey)store.getKey("benchmark", "benchmark-test-only".toCharArray());
        cert = (X509Certificate)store.getCertificate("benchmark");
        Path[] files;
        try (var paths = Files.list(corpus)) { files = paths.filter(p -> p.toString().endsWith(".pdf")).sorted().toArray(Path[]::new); }
        if (files.length == 0) throw new IOException("Empty corpus");
        try (ExecutorService pool = Executors.newFixedThreadPool(workers)) {
            phase(pool, files, out, workers, warm);
            List<Double> times = phase(pool, files, out, workers, duration);
            Collections.sort(times);
            System.out.printf(Locale.ROOT, "{\"engine\":\"%s\",\"workers\":%d,\"count\":%d,\"elapsed_s\":%.6f,\"docs_s\":%.6f,\"p50_ms\":%.6f,\"p95_ms\":%.6f,\"p99_ms\":%.6f,\"errors\":0}%n",
                engine, workers, times.size(), elapsed, times.size()/elapsed,
                percentile(times,.5), percentile(times,.95), percentile(times,.99));
        }
    }
}
