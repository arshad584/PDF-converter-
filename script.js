const imageInput = document.getElementById('imageInput');
const fileList = document.getElementById('fileList');
const fileListContainer = document.getElementById('fileListContainer');
const downloadBtn = document.getElementById('downloadBtn');
const clearAll = document.getElementById('clearAll');

let imagesArray = [];

// Handle image picking
imageInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            imagesArray.push(event.target.result);
            renderPreview();
        };
    });
});

function renderPreview() {
    fileList.innerHTML = '';
    if (imagesArray.length > 0) {
        fileListContainer.style.display = 'block';
        downloadBtn.disabled = false;
    } else {
        fileListContainer.style.display = 'none';
        downloadBtn.disabled = true;
    }

    imagesArray.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.onclick = () => {
            imagesArray.splice(index, 1);
            renderPreview();
        };
        fileList.appendChild(img);
    });
}

clearAll.onclick = () => {
    imagesArray = [];
    renderPreview();
};

downloadBtn.onclick = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    downloadBtn.innerText = "MAKING YOUR PDF...";

    imagesArray.forEach((data, i) => {
        if (i > 0) doc.addPage();
        doc.addImage(data, 'JPEG', 10, 10, 190, 0);
    });

    doc.save('SwiftPDF_Export.pdf');
    downloadBtn.innerText = "DOWNLOAD PDF NOW";
};