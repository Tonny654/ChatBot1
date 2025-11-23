// État du bot
let step = 1;
let data = { zone: "", machine: "", ligne: "", probleme: "" };

// Évènements : clic + touche entrée
document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});

// Fonction principale
function sendMessage() {
    let input = document.getElementById("user-input");
    let text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");

    // Logique du bot
    switch (step) {

        case 1:
            data.zone = text;
            botReply("Très bien. Quelle <b>machine</b> ?");
            step = 2;
            break;

        case 2:
            data.machine = text;
            botReply("Merci ! Sur quelle <b>ligne</b> ?");
            step = 3;
            break;

        case 3:
            data.ligne = text;
            botReply("Parfait. Maintenant explique-moi ton <b>problème</b>.");
            step = 4;
            break;

        case 4:
            data.probleme = text;

            // API simulée
            const result = simulateAPI(data);
            botReply(result);

            step = 5;
            break;

        default:
            botReply("Analyse terminée. Recharge la page pour recommencer !");
            break;
    }

    input.value = "";
    scrollToBottom();
}

// Ajouter un message
function addMessage(text, type) {
    let chatBox = document.getElementById("chat-box");
    let msg = document.createElement("div");
    msg.className = "message " + type;
    msg.innerHTML = text;
    chatBox.appendChild(msg);
}

// Réponse bot
function botReply(text) {
    addMessage(text, "bot");
}

// Scroll auto
function scrollToBottom() {
    let chatBox = document.getElementById("chat-box");
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Simulation d'une API
function simulateAPI(data) {
    return `
        Merci ! Voici ton récapitulatif :<br><br>
        🔹 Zone : <b>${data.zone}</b><br>
        🔹 Machine : <b>${data.machine}</b><br>
        🔹 Ligne : <b>${data.ligne}</b><br>
        🔹 Problème : <b>${data.probleme}</b><br><br>

        👉 <b>Analyse automatique :</b><br>
        Le problème semble lié à la machine <b>${data.machine}</b> située dans la zone <b>${data.zone}</b>.<br><br>

        Je te conseille de vérifier :<br>
        • As-tu scanné la bonne étiquette<br>
        • Le materiel est-il consommé physiquement<br>
        • As-tu choisi le bonne emplacement?<br>
        • As-tu choisi le bon maateriel<br>
        • les messages d’erreur à l’écran<br><br>

        Si le problème persiste, contacte le service MES.
    `;
}
