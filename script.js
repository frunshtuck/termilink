const input = document.getElementById("command");
const output = document.getElementById("output");
const promptEl = document.getElementById("prompt");

// Détecter navigateur
function getBrowser() {
  const ua = navigator.userAgent;
  if(ua.includes("Edg")) return "edge";
  if(ua.includes("Firefox")) return "firefox";
  if(ua.includes("Chrome") && !ua.includes("Edg")) return "chrome";
  if(ua.includes("Safari") && !ua.includes("Chrome")) return "safari";
  return "browser";
}

const browser = getBrowser();
const user = "visitor";
const promptText = `[${user}@${browser}:~$]`;
promptEl.textContent = "";

// Liens Linktree
const links = {
  email: "frunshtuck@gmail.com",
  youtube: "https://youtube.com/@Frunshtuck",
  github: "https://github.com/Frunshtuck",
  twitter: "https://twitter.com/",
  linkedin: "https://linkedin.com/",
  portfolio: "https://example.com/",
};

const commands = ["help","about","links","open","projects","contact","clear","email","github","youtube"];
let history = [];
let historyIndex = -1;

// Affichage texte
function print(text, delay=0) {
  if(delay === 0) {
    const div = document.createElement("div");
    div.innerHTML = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  } else {
    let i = 0;
    const div = document.createElement("div");
    output.appendChild(div);
    function type() {
      if(i < text.length) {
        div.innerHTML += text[i];
        i++;
        output.scrollTop = output.scrollHeight;
        setTimeout(type, delay);
      }
    }
    type();
  }
}

// Exécution des commandes
function runCommand(cmd) {
  const args = cmd.split(" ");
  const command = args[0];

  switch(command) {
    case "help":
      print("Commandes disponibles:");
      print(commands.join("  "));
      print("Exemple: open github");
      break;

    case "about":
      print("Bienvenue sur mon terminal interactif.");
      print("Tape 'links' pour voir mes réseaux.");
      break;

    case "links":
      Object.keys(links).forEach(link => {
        print(`${link} → <a href="${links[link]}" target="_blank">${links[link]}</a>`);
      });
      break;

    case "open":
      const site = args[1];
      if(site && links[site]) {
        window.open(links[site], "_blank");
        print(`Opening ${site}...`);
      } else {
        print("Lien inconnu. Tape 'links' pour voir les liens disponibles.");
      }
      break;

    case "youtube":
      print("&nbsp;")
      print(".+########################+.")
      print("=##########*###############+")
      print("*##########&nbsp;&nbsp;=+############*")
      print("*##########&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;=*########*")
      print("*##########&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;=*########*")
      print("*##########&nbsp;&nbsp;=+############*")
      print("=##########*###############+")
      print(" *########################*")
      print("&nbsp;")
      print("YouTube : https://youtube.com/@Frunshtuck")
      break;
    case "github":
      print("&nbsp;")
      print("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-*#@@@@@@%*=.")
      print("&nbsp;&nbsp;&nbsp;&nbsp;:#%@@@@@@@@@@@@%#-")
      print("&nbsp;&nbsp;&nbsp;#@@&nbsp;&nbsp;&nbsp;-+====+-.&nbsp;&nbsp;#@#.")
      print("&nbsp;.%@@@&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;#@@@:")
      print("&nbsp;*@@@:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;%@@%")
      print("&nbsp;@@@#&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+@@@:")
      print("&nbsp;@@@%&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;*@@@:")
      print("&nbsp;#@@@#.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+@@@%")
      print("&nbsp;.@@#+%#+-.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-+#@@@@@:")
      print("&nbsp;.#@* =**.&nbsp;&nbsp;&nbsp;&nbsp;@@@@@@%:")
      print("&nbsp;&nbsp;&nbsp;&nbsp;-#%+==.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;@@@@%=")
      print("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.=*#.&nbsp;&nbsp;&nbsp;&nbsp;@@@")
      print("&nbsp;")
      print("GitHub : https://github.com/Frunshtuck")
      break;    

    case "email":
      print("&nbsp;")
      print("&nbsp;____________________")
      print("|\\&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/|")
      print("| \\________________/ |")
      print("|&nbsp;&nbsp;________________&nbsp;&nbsp;|")
      print("|&nbsp;&nbsp;frunshtuck@gmail&nbsp;&nbsp;|")
      print("|&nbsp;&nbsp;________________&nbsp;&nbsp;|")
      print("|____________________|");
      break;

    case "clear":
      output.innerHTML = "";
      break;

    case "":
      break;

    default:
      print(command + ": command not found");
  }
}

// Mini boot
function miniBoot(lines, callback) {
  let i = 0;
  function nextLine() {
    if(i < lines.length) {
      print(lines[i], 20);
      i++;
      setTimeout(nextLine, 100);
    } else {
      callback();
    }
  }
  nextLine();
}

window.addEventListener("load", () => {
  input.disabled = true;
  const bootLines = [
    "Booting Termlink...",
    "Initializing modules...",
    "Loading user profiles...",
    "System ready."
  ];
  miniBoot(bootLines, () => {
    input.disabled = false;
    promptEl.textContent = promptText;
    input.focus();
  });
});

// Gestion clavier
input.addEventListener("keydown", function(e) {
  if(e.key === "Enter") {
    const cmd = input.value.trim();
    if(cmd) print(`${promptText} ${cmd}`);
    history.push(cmd);
    historyIndex = history.length;
    runCommand(cmd);
    input.value = "";
  }

  // Historique ↑
  if(e.key === "ArrowUp" && historyIndex > 0) {
    historyIndex--;
    input.value = history[historyIndex];
  }

  // Historique ↓
  if(e.key === "ArrowDown") {
    if(historyIndex < history.length - 1) {
      historyIndex++;
      input.value = history[historyIndex];
    } else {
      historyIndex = history.length;
      input.value = "";
    }
  }

  // Tab completion
  if(e.key === "Tab") {
    e.preventDefault();
    const value = input.value;
    const matches = commands.filter(cmd => cmd.startsWith(value));
    if(matches.length === 1) input.value = matches[0];
  }
});

// Focus auto
window.addEventListener("click", () => input.focus());