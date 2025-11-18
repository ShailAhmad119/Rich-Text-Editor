
const formatDoc = (cmd, value = null) => {
  const content = document.getElementById("content");
  content.focus();

  if (value !== null) {
    document.execCommand(cmd, false, value);
  } else {
    document.execCommand(cmd, false, null);
  }
};


const handleAddLink = () => {
  const url = prompt("Enter the link URL:");
  if (url) formatDoc("createLink", url);
};


let jsPDF;
document.addEventListener("DOMContentLoaded", () => {
  jsPDF = window.jspdf.jsPDF; 
});

//.... main logic for file select....//
document.addEventListener("DOMContentLoaded", () => {
  const fileSelect = document.querySelector(".head select");
  const content = document.getElementById("content");
  const fileNameInput = document.getElementById("FileName");

  content.focus();

  fileSelect.addEventListener("change", (e) => {
    const value = e.target.value;

    if (value === "new") {
      content.innerHTML = "";
    }

    else if (value === "save-text") {
      const text = content.innerText;
      const blob = new Blob([text], { type: "text/plain" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = (fileNameInput.value || "Untitled") + ".txt";
      link.click();
    }

    else if (value === "save-pdf") {
      if (!jsPDF) {
        alert("Error: jsPDF not loaded correctly.");
        return;
      }

      if (!content.innerText.trim()) {
        alert("Editor is empty!");
        return;
      }

      const doc = new jsPDF("p", "pt", "a4");

      doc.html(content, {
        callback: function (pdf) {
          pdf.save((fileNameInput.value || "Untitled") + ".pdf");
        },
        x: 20,
        y: 20,
        html2canvas: { scale: 0.9 }
      });
    }

    e.target.value = "";
  });
});
