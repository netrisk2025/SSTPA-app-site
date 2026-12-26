import { CodePanel } from "../components/CodePanel";
import { Cta, DataTable, PageHeader, Section } from "../components/Ui";
import { SERVICES } from "../data/site";
import { Link, usePageMeta } from "../router";

const PREREQUISITES = [
  ["Container runtime", "Docker with Linux containers and Docker Compose version 2 or later"],
  ["Ports", "80 and 443, reserved for Caddy"],
  ["Linux and macOS", "Bash and OpenSSL"],
  ["Windows", "Windows 11 and PowerShell"],
  ["Storage", "A private, persistent directory for the extracted package"],
];

const VERIFY_LINUX = "sha256sum -c sstpa-3.0.0.zip.sha256";
const VERIFY_MACOS = "shasum -a 256 -c sstpa-3.0.0.zip.sha256";
const VERIFY_WINDOWS = "Get-FileHash .\\sstpa-3.0.0.zip -Algorithm SHA256";
const CERTIFICATE = `docker compose --env-file deploy/.env -f deploy/docker-compose.yml \\
  cp caddy:/data/caddy/pki/authorities/local/root.crt ./sstpa-root.crt`;
const LOAD = `cd deploy
./load-reference-data.sh
./load-firesat.sh`;
const DEV_BACKEND = `cd backend
STORE_DRIVER=memory \\
FIRESAT_SEED_PATH=../example-data/firesat/firesat-seed.json \\
REFERENCE_SEED_PATH=../sustainment/seed/reference-seed.json \\
SEED_DEV_USERS=true \\
go run ./cmd/sstpa-backend`;
const DEV_FRONTEND = `cd frontend
npm install && npm run dev`;
const DEV_CHECKS = `# Backend
cd backend && go test -race ./...

# Frontend
cd frontend && npm run build && npm test

# Reference pipeline and example data
python3 -m unittest discover -s sustainment/tests
python3 example-data/validate_firesat.py`;

const CONTENTS = [
  ["Verify the package", "verify"],
  ["Install", "install"],
  ["Trust the local certificate", "certificate"],
  ["Register the Root Admin", "register"],
  ["Load reference and example data", "data"],
  ["Services", "services"],
  ["Uninstall", "uninstall"],
  ["Developer quick start", "development"],
];

export function DeploymentPage() {
  usePageMeta("Deployment — SSTPA Tools", "Installation and operation guide for SSTPA Tools V3 on a disconnected network: package verification, installers, local certificate, example data, services, and developer setup.");
  return (
    <>
      <PageHeader tag="Deployment" title="Air-gapped installation and operation" actions={<Cta href="/architecture#services">Service architecture</Cta>}>
        <p>
          The release package contains the container images, configuration, example data, and an optional desktop installer. The
          installation makes no network requests outside the host.
        </p>
      </PageHeader>
      <Section title="Before you begin" intro={<nav aria-label="On this page"><ul className="plain-list">{CONTENTS.map(([label, id]) => <li key={id}><Link href={`#${id}`}>{label}</Link></li>)}</ul></nav>}>
        <DataTable caption="Prerequisites" head={["Item", "Requirement"]} rows={PREREQUISITES} />
        <p className="note">
          A package built without container images requires every image tag to be present on the destination host.
        </p>
      </Section>
      <Section id="verify" tone="layer" title="1. Verify the package">
        <p className="prose">
          Compare the digest of the ZIP file with a release manifest from a trusted source. Then extract the file to a private,
          persistent directory.
        </p>
        <CodePanel title="Linux" code={VERIFY_LINUX} language="shell" numbered={false} />
        <CodePanel title="macOS" code={VERIFY_MACOS} language="shell" numbered={false} />
        <CodePanel title="Windows PowerShell" code={VERIFY_WINDOWS} language="shell" numbered={false} />
      </Section>
      <Section id="install" title="2. Install">
        <p className="prose">
          Run the installer from the extracted directory. It checks each file against the SHA-256 manifest, loads the local
          images, writes random passwords to <code>deploy/.env</code> on the first run, and starts the services without pulling images.
        </p>
        <CodePanel title="Linux and macOS" code="./install.sh" language="shell" numbered={false} />
        <CodePanel title="Windows 11 PowerShell" code=".\install.ps1" language="shell" numbered={false} />
        <p className="note">
          Keep <code>deploy/.env</code> with the database backup and restrict access to the installation directory. The desktop
          package in <code>desktop/</code> is installed separately with the operating system's installer.
        </p>
      </Section>
      <Section id="certificate" tone="layer" title="3. Trust the local certificate">
        <p className="prose">
          Caddy issues its certificate from a private local authority. Export the public root certificate, verify its origin, and
          add it to the trust store according to local policy before opening <code>https://localhost</code>.
        </p>
        <CodePanel title="Export the root certificate" code={CERTIFICATE} language="shell" numbered={false} />
      </Section>
      <Section id="register" title="4. Register the Root Admin">
        <p className="prose">
          Open <code>https://localhost</code> and complete the registration form. The form is available only while no Root Admin
          exists. Additional accounts are created in the <Link href="/tools/admin">Admin tool</Link>.
        </p>
        <p className="prose">
          Grafana is available at <code>https://localhost/grafana/</code>. The user name is <code>admin</code>, and the password is
          the generated value in <code>deploy/.env</code>.
        </p>
      </Section>
      <Section id="data" tone="layer" title="5. Load reference and example data">
        <p className="prose">
          The Bash loaders check each payload against its SHA-256 file. Load the reference catalog first, because the FireSat
          model refers to it.
        </p>
        <CodePanel title="Load the bundled data" code={LOAD} language="shell" numbered={false} />
        <p className="note">
          Run the loaders only on a new example database. Loading the data again restores the original properties and can
          overwrite edits.
        </p>
      </Section>
      <Section id="services" title="Services" intro={<p>Only Caddy publishes ports on the host.</p>}>
        <DataTable
          caption="Installed services"
          head={["Service", "Image", "Function", "Ports"]}
          rows={SERVICES.map((service) => [service.name, service.image, service.role, service.ports])}
          mono={[0, 1]}
        />
      </Section>
      <Section id="uninstall" tone="layer" title="Uninstall">
        <p className="prose">
          The uninstaller stops and removes the service containers and networks. Named volumes, images, credentials, and the
          extracted directory remain for recovery. Remove the trusted certificate separately.
        </p>
        <CodePanel title="Linux and macOS" code="./uninstall.sh" language="shell" numbered={false} />
        <CodePanel title="Windows 11 PowerShell" code=".\uninstall.ps1" language="shell" numbered={false} />
      </Section>
      <Section
        id="development"
        title="Developer quick start"
        intro={<p>The in-memory store needs no database. The development accounts must not be enabled in production.</p>}
      >
        <CodePanel title="Terminal 1, backend" code={DEV_BACKEND} language="shell" numbered={false} />
        <CodePanel title="Terminal 2, workspace" code={DEV_FRONTEND} language="shell" numbered={false} />
        <CodePanel title="Checks" code={DEV_CHECKS} language="shell" numbered={false} />
      </Section>
    </>
  );
}
