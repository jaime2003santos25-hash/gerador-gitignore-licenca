// Lógica: gera README, .gitignore sem duplicatas e LICENSE; cuida de copiar/baixar.
const $ = (id) => document.getElementById(id);
const optionsEl = $("options");
$("license-year").value = new Date().getFullYear();

// Monta as opções de tecnologia como botões marcáveis.
Object.keys(TEMPLATES).forEach((name) => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = name;
  if (["Node", "VS Code"].includes(name)) input.checked = true;
  input.addEventListener("change", renderGitignore);
  label.append(input, document.createTextNode(name));
  label.dataset.name = name.toLowerCase();
  optionsEl.appendChild(label);
});

// Busca: esconde as opções que não combinam com o texto digitado.
$("search").addEventListener("input", (e) => {
  const term = e.target.value.trim().toLowerCase();
  let visible = 0;
  optionsEl.querySelectorAll("label").forEach((label) => {
    const show = label.dataset.name.includes(term);
    label.hidden = !show;
    if (show) visible++;
  });
  $("no-results").hidden = visible > 0;
});

function renderGitignore() {
  const selected = [...optionsEl.querySelectorAll("input:checked")].map((i) => i.value);
  if (!selected.length) {
    $("gitignore-output").textContent = "# Selecione pelo menos uma opção acima.";
    return;
  }
  const seen = new Set();
  const parts = ["# Gerado com o Kit do Projeto"];
  selected.forEach((name) => {
    const lines = TEMPLATES[name].filter((line) => !seen.has(line) && seen.add(line));
    if (lines.length) parts.push("", `# ${name}`, ...lines);
  });
  $("gitignore-output").textContent = parts.join("\n") + "\n";
}

function renderLicense() {
  const name = $("license-name").value.trim() || "Seu nome";
  const year = $("license-year").value || new Date().getFullYear();
  $("license-output").textContent = LICENSES[$("license-select").value](year, name);
}

// Gera um README bonito em português a partir do formulário.
function renderReadme() {
  const name = $("readme-name").value.trim() || "Nome do Projeto";
  const desc = $("readme-desc").value.trim() || "Descreva aqui, em uma frase, o que seu projeto faz.";
  const techs = $("readme-tech").value.split(",").map((t) => t.trim()).filter(Boolean);
  const run = $("readme-run").value.trim();
  const author = $("readme-author").value.trim() || "Seu nome";
  const lines = [`# ${name}`, "", desc, ""];
  if (techs.length) lines.push("## Tecnologias", "", ...techs.map((t) => `- ${t}`), "");
  lines.push("## Como rodar", "");
  if (run) lines.push("```bash", run, "```", "");
  else lines.push("Explique aqui os passos para rodar o projeto.", "");
  lines.push("## Autor", "", `Feito por **${author}**.`, "", "## Licença", "", "Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).", "");
  $("readme-output").textContent = lines.join("\n");
}

async function copyText(text, button) {
  await navigator.clipboard.writeText(text);
  const original = button.textContent;
  button.textContent = "Copiado! ✅";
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

$("copy-readme").addEventListener("click", (e) => copyText($("readme-output").textContent, e.target));
$("download-readme").addEventListener("click", () => download("README.md", $("readme-output").textContent));
$("copy-gitignore").addEventListener("click", (e) => copyText($("gitignore-output").textContent, e.target));
$("download-gitignore").addEventListener("click", () => download(".gitignore", $("gitignore-output").textContent));
$("copy-license").addEventListener("click", (e) => copyText($("license-output").textContent, e.target));
$("download-license").addEventListener("click", () => download("LICENSE", $("license-output").textContent));
["license-select", "license-name", "license-year"].forEach((id) => $(id).addEventListener("input", renderLicense));
["readme-name", "readme-desc", "readme-tech", "readme-run", "readme-author"].forEach((id) => $(id).addEventListener("input", renderReadme));

renderReadme();
renderGitignore();
renderLicense();
