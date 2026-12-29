// Lógica: monta as opções, gera os arquivos sem duplicatas e cuida de copiar/baixar.
const optionsEl = document.getElementById("options");
const gitignoreOut = document.getElementById("gitignore-output");
const licenseOut = document.getElementById("license-output");
const licenseSelect = document.getElementById("license-select");
const licenseName = document.getElementById("license-name");
const licenseYear = document.getElementById("license-year");
licenseYear.value = new Date().getFullYear();

Object.keys(TEMPLATES).forEach((name) => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = name;
  if (["Node", "VS Code"].includes(name)) input.checked = true;
  input.addEventListener("change", renderGitignore);
  label.append(input, document.createTextNode(name));
  optionsEl.appendChild(label);
});

function renderGitignore() {
  const selected = [...optionsEl.querySelectorAll("input:checked")].map((i) => i.value);
  if (!selected.length) {
    gitignoreOut.textContent = "# Selecione pelo menos uma opção acima.";
    return;
  }
  const seen = new Set();
  const parts = ["# Gerado com o Gerador de .gitignore e Licença"];
  selected.forEach((name) => {
    const lines = TEMPLATES[name].filter((line) => !seen.has(line) && seen.add(line));
    if (lines.length) parts.push("", `# ${name}`, ...lines);
  });
  gitignoreOut.textContent = parts.join("\n") + "\n";
}

function renderLicense() {
  const name = licenseName.value.trim() || "Seu nome";
  const year = licenseYear.value || new Date().getFullYear();
  licenseOut.textContent = LICENSES[licenseSelect.value](year, name);
}

async function copyText(text, button) {
  await navigator.clipboard.writeText(text);
  const original = button.textContent;
  button.textContent = "Copiado!";
  setTimeout(() => (button.textContent = original), 1600);
}

function download(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById("copy-gitignore").addEventListener("click", (e) => copyText(gitignoreOut.textContent, e.target));
document.getElementById("download-gitignore").addEventListener("click", () => download(".gitignore", gitignoreOut.textContent));
document.getElementById("copy-license").addEventListener("click", (e) => copyText(licenseOut.textContent, e.target));
document.getElementById("download-license").addEventListener("click", () => download("LICENSE", licenseOut.textContent));
[licenseSelect, licenseName, licenseYear].forEach((el) => el.addEventListener("input", renderLicense));

renderGitignore();
renderLicense();
