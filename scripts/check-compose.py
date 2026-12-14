"""Start an isolated Compose project, verify it, restart it, and remove only it."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import time
import urllib.error
import urllib.request
import uuid

ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def check(browser):
    project = 'pdf-signer-check-' + uuid.uuid4().hex[:10]
    env = dict(os.environ, DEMO_PORT='0')
    compose = ['docker', 'compose', '--project-name', project, '--file', str(ROOT / 'compose.yaml')]
    def run(*args):
        return subprocess.check_output([*compose, *args], env=env, text=True).strip()
    def metadata(cid):
        return json.loads(subprocess.check_output(['docker', 'inspect', cid], env=env, text=True))[0]
    try:
        run('up', '--no-build', '--detach', '--wait', '--wait-timeout', '40')
        cid = run('ps', '--quiet', 'demo')
        meta = metadata(cid)
        host = meta['HostConfig']
        require(meta['Config']['User'] == '65532:65532' and host['ReadonlyRootfs'], 'non-root/read-only policy missing')
        require('ALL' in host['CapDrop'] and 'no-new-privileges:true' in host['SecurityOpt'], 'privilege restrictions missing')
        require(host['Memory'] == 512 * 1024 * 1024 and host['PidsLimit'] == 64 and host['NanoCpus'] == 2_000_000_000, 'resource bounds missing')
        require('/tmp' in host['Tmpfs'] and 'size=128m' in host['Tmpfs']['/tmp'], 'temporary storage bound missing')
        bindings = meta['NetworkSettings']['Ports']['8080/tcp']
        require(len(bindings) == 1 and bindings[0]['HostIp'] == '127.0.0.1', 'port is exposed beyond host loopback')
        base = 'http://127.0.0.1:' + bindings[0]['HostPort']
        old = json.load(urllib.request.urlopen(base + '/api/info', timeout=5))
        subprocess.run([os.environ.get('DEMO_PYTHON', 'python3'), str(ROOT / 'scripts/check-demo-http.py'), '--url', base], check=True, env=env)
        if browser:
            subprocess.run(['npm', 'run', 'test:browser'], cwd=ROOT, env=dict(env, DEMO_URL=base), check=True)
        run('restart', '--timeout', '10', 'demo')
        # Docker can assign a new host port when a port-0 container restarts.
        bindings = metadata(cid)['NetworkSettings']['Ports']['8080/tcp']
        require(len(bindings) == 1 and bindings[0]['HostIp'] == '127.0.0.1', 'restart changed loopback binding')
        base = 'http://127.0.0.1:' + bindings[0]['HostPort']
        fresh = None
        for _ in range(100):
            try:
                fresh = json.load(urllib.request.urlopen(base + '/api/info', timeout=1))
                if fresh['fingerprint'] != old['fingerprint']: break
            except (OSError, ValueError):
                pass
            time.sleep(.1)
        require(fresh and fresh['fingerprint'] != old['fingerprint'], 'restart did not become ready with a fresh identity')
        try:
            urllib.request.urlopen(urllib.request.Request(base + '/api/sign', data=b'pdf', headers={
                'Origin': base, 'Content-Type': 'application/pdf', 'X-Demo-Token': old['token']}), timeout=5)
        except urllib.error.HTTPError as error:
            require(error.code == 403, 'old session rejected incorrectly')
        else:
            raise RuntimeError('old browser session survived restart')
        subprocess.run(['docker', 'exec', cid, '/pdf-signer', 'healthcheck'], env=env, check=True)
        run('stop', '--timeout', '10', 'demo')
        state = metadata(cid)['State']
        require(state['ExitCode'] == 130 and not state['OOMKilled'], 'container did not shut down cooperatively')
        print('Compose passed: runtime bounds, loopback, signing, restart identity/token rotation, health, and graceful shutdown.')
    finally:
        subprocess.run([*compose, 'down', '--timeout', '10'], env=env, check=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', action='store_true')
    check(parser.parse_args().browser)
