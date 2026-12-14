#!/usr/bin/env python3
"""Create one synthetic unsigned PDF, refusing to replace any existing file."""
import argparse
from pathlib import Path


def create(path):
    content=b'BT /F1 12 Tf 20 100 Td (PDF SIGNER DEMO - TEST DATA ONLY) Tj ET\n'
    objects=[b'<< /Type /Catalog /Pages 2 0 R >>',
        b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 160] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        b'<< /Length '+str(len(content)).encode()+b' >>\nstream\n'+content+b'endstream']
    data=bytearray(b'%PDF-1.7\n');offsets=[]
    for i,obj in enumerate(objects,1):
        offsets.append(len(data));data.extend(f'{i} 0 obj\n'.encode()+obj+b'\nendobj\n')
    xref=len(data)
    data.extend(b'xref\n0 6\n0000000000 65535 f \n')
    for offset in offsets:data.extend(f'{offset:010d} 00000 n \n'.encode())
    data.extend(f'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n'.encode())
    with path.open('xb') as f:f.write(data)


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('output',type=Path);create(p.parse_args().output)
