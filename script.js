const linksInput = document.getElementById('linksInput');
const convertButton = document.getElementById('convertButton');
const resultsSection = document.getElementById('resultsSection');
const resultsContainer = document.getElementById('resultsContainer');
const copyAllButton = document.getElementById('copyAllButton');

let generatedResults = [];

convertButton.addEventListener('click', processLinks);
copyAllButton.addEventListener('click', copyAllLinks);

function processLinks() {
    const rawText = linksInput.value.trim();
    
    resultsContainer.innerHTML = '';
    generatedResults = []; 
    
    if (rawText === '') {
        resultsSection.classList.remove('hidden');
        copyAllButton.classList.add('hidden');
        resultsContainer.innerHTML = `
            <div class="result-item bg-red-800 bg-opacity-50 p-4 rounded-lg text-center">
                Input tidak boleh kosong!
            </div>`;
        return;
    }

    const lines = rawText.split('\n');
    let hasResults = false;

    lines.forEach((line, index) => {
        line = line.trim();
        if (line === '') return;

        let fileName = null;
        let url = line;

        if (line.includes('http')) {
            const parts = line.split('http');
            const potentialName = parts[0].trim();
            
            if (potentialName.length > 0) {
                fileName = potentialName;
                url = 'http' + parts.slice(1).join('http');
            }
        }

        const fileId = extractFileId(url);
        let resultElement;

        if (fileId) {
            const directLink = `https://drive.google.com/uc?export=download&id=${fileId}`;
            generatedResults.push({ name: fileName, link: directLink }); 
            
            resultElement = createResultElement(directLink, line, index, true, fileName);
            hasResults = true;
        } else {
            resultElement = createResultElement(null, line, index, false, fileName);
        }
        
        resultsContainer.insertAdjacentHTML('beforeend', resultElement);
    });

    if (hasResults || lines.length > 0) {
        resultsSection.classList.remove('hidden');
    } else {
        resultsSection.classList.add('hidden');
    }

    if (generatedResults.length > 0) {
        copyAllButton.classList.remove('hidden');
    } else {
        copyAllButton.classList.add('hidden');
    }
}

function extractFileId(url) {
    let fileId = null;
    const regex = /(?:file\/d\/|id=)([a-zA-Z0-9_-]{28,})/;
    const match = url.match(regex);
    
    if (match && match[1]) {
        fileId = match[1];
    }
    return fileId;
}

function createResultElement(directLink, originalLine, index, isSuccess, fileName = null) {
    const animationDelay = `animation-delay: ${index * 100}ms`;

    const titleHtml = fileName 
        ? `<span class="text-lg font-semibold text-white block truncate" title="${fileName}">${fileName}</span>` 
        : '';

    if (isSuccess) {
        return `
            <div class="result-item p-4 bg-black bg-opacity-30 rounded-lg shadow" style="${animationDelay}">
                <div class="mb-2">
                    ${titleHtml}
                    <span class="text-xs text-blue-200 block truncate">Link Asli: ${originalLine}</span>
                </div>
                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <a href="${directLink}" target="_blank" class="text-green-300 font-medium break-all hover:text-green-100 transition duration-300">
                        ${directLink}
                    </a>
                    <div class="flex-shrink-0 flex gap-2">
                        <button onclick="copyToClipboard(this, '${directLink}')"
                            class="copy-btn py-2 px-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center space-x-1.5">
                            <ion-icon name="clipboard-outline"></ion-icon>
                            <span class="text-sm">Copy</span>
                        </button>
                        <a href="${directLink}" class="py-2 px-3 bg-green-600 hover:bg-green-700 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center space-x-1.5" download>
                            <ion-icon name="download-outline"></ion-icon>
                            <span class="text-sm">Unduh</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
    } else {
        return `
            <div class="result-item p-4 bg-red-800 bg-opacity-50 rounded-lg shadow" style="${animationDelay}">
                <div class="mb-1">
                    ${titleHtml}
                    <span class="text-xs text-red-200 block truncate">Link Asli: ${originalLine}</span>
                </div>
                <p class="font-medium text-red-100">Gagal: Link tidak valid atau ID file tidak ditemukan.</p>
            </div>
        `;
    }
}

function copyToClipboard(buttonElement, textToCopy) {
    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = buttonElement.innerHTML;
        buttonElement.innerHTML = `
            <ion-icon name="checkmark-outline"></ion-icon>
            <span class="text-sm">Disalin!</span>
        `;
        buttonElement.classList.add('bg-green-600', 'hover:bg-green-700');
        buttonElement.classList.remove('bg-blue-600', 'hover:bg-blue-700');
        
        setTimeout(() => {
            buttonElement.innerHTML = originalText;
            buttonElement.classList.remove('bg-green-600', 'hover:bg-green-700');
            buttonElement.classList.add('bg-blue-600', 'hover:bg-blue-700');
        }, 2000);
    }).catch(err => {
        console.error('Gagal menyalin: ', err);
        alert('Gagal menyalin ke clipboard.');
    });
}

function copyAllLinks() {
    if (generatedResults.length === 0) return;

    const allLinksText = generatedResults.map(result => {
        if (result.name) {
            return `${result.name}: ${result.link}`;
        } else {
            return result.link;
        }
    }).join('\n');

    navigator.clipboard.writeText(allLinksText).then(() => {
        const button = copyAllButton;
        const originalHtml = button.innerHTML;
        
        button.innerHTML = `
            <ion-icon name="checkmark-done-outline"></ion-icon>
            <span>Semua Disalin!</span>
        `;
        button.classList.add('bg-blue-600', 'hover:bg-blue-700');
        button.classList.remove('bg-green-600', 'hover:bg-green-700');

        setTimeout(() => {
            button.innerHTML = originalHtml;
            button.classList.remove('bg-blue-600', 'hover:bg-blue-700');
            button.classList.add('bg-green-600', 'hover:bg-green-700');
        }, 2000);

    }).catch(err => {
        console.error('Gagal menyalin semua: ', err);
        alert('Gagal menyalin semua link.');
    });
}