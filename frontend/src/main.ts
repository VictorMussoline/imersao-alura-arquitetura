import './style.css';
import { PageFlip } from 'page-flip';
import confetti from 'canvas-confetti';

const API_BASE_URL = "http://localhost:8000";

interface Figurinha {
    id: number;
    nome: string;
    imagem_url: string;
}

let isMuted = false;
let pageFlipInstance: PageFlip | null = null;

// ===================================================
// EFEITOS SONOROS (Web Audio API)
// ===================================================

function playPaperTurnSound() {
    if (isMuted) return;

    try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) return;

        const audioCtx = new AudioContextClass();
        const duration = 0.45; // segundos
        const sampleRate = audioCtx.sampleRate;
        const bufferSize = sampleRate * duration;
        const buffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
        const data = buffer.getChannelData(0);

        // Sintetiza ruído branco com um envelope de volume personalizado para virada de página
        for (let i = 0; i < bufferSize; i++) {
            const progress = i / bufferSize;
            const noise = Math.random() * 2 - 1;

            let envelope = 0;
            if (progress < 0.3) {
                envelope = progress / 0.3; // Rápida subida de volume
            } else {
                envelope = (1 - progress) / 0.7; // Descida suave
            }

            const paperCrackle = Math.random() > 0.985 ? (Math.random() * 2 - 1) * 0.35 : 0;
            data[i] = (noise * 0.65 + paperCrackle) * envelope * 0.12;
        }

        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;

        const bandpassFilter = audioCtx.createBiquadFilter();
        bandpassFilter.type = "bandpass";
        bandpassFilter.Q.value = 2.0;

        // Variação dinâmica de frequência: começa em 1500Hz e desce até 350Hz
        bandpassFilter.frequency.setValueAtTime(1500, audioCtx.currentTime);
        bandpassFilter.frequency.exponentialRampToValueAtTime(350, audioCtx.currentTime + duration);

        const lowpassFilter = audioCtx.createBiquadFilter();
        lowpassFilter.type = "lowpass";
        lowpassFilter.frequency.setValueAtTime(3800, audioCtx.currentTime);

        noiseNode.connect(bandpassFilter);
        bandpassFilter.connect(lowpassFilter);
        lowpassFilter.connect(audioCtx.destination);

        noiseNode.start();
    } catch (e) {
        console.warn("Falha ao tocar som de virada de página:", e);
    }
}

function playStickerPasteSound() {
    if (isMuted) return;

    try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) return;

        const audioCtx = new AudioContextClass();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = 'triangle'; // Onda triangular para um som de colagem suave e abafado
        osc.frequency.setValueAtTime(500, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.18);

        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.18);
    } catch (e) {
        // Silencia erros de áudio do navegador
    }
}

// ===================================================
// CELEBRAÇÕES GRÁFICAS (Confetes)
// ===================================================

function dispararGrandeCelebracao() {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.8 },
            colors: ['#E6009E', '#A1006E', '#FF17A8', '#FAF5FA']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.8 },
            colors: ['#E6009E', '#A1006E', '#FF17A8', '#FAF5FA']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// ===================================================
// BUSCA E COLAGEM SEQUENCIAL DE FIGURINHAS
// ===================================================

async function preencherFigurinhas() {
    try {
        const response = await fetch(`${API_BASE_URL}/figurinhas`);

        if (!response.ok) {
            throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
        }

        const figurinhas: Figurinha[] = await response.json();
        const porId = new Map<number, Figurinha>(figurinhas.map(f => [f.id, f]));
        
        const slots = Array.from(document.querySelectorAll<HTMLElement>(".sticker-slot"));

        // Filtra slots que possuem figurinhas na API
        const slotsAPreencher = slots.filter(slot => {
            const slotNumeroEl = slot.querySelector(".slot-number");
            if (!slotNumeroEl) return false;
            const id = parseInt(slotNumeroEl.textContent?.replace("#", "") || "0", 10);
            return porId.has(id);
        });

        let coladasComSucesso = 0;

        // Efeito sequencial: cola cada figurinha uma após a outra
        for (let i = 0; i < slotsAPreencher.length; i++) {
            const slot = slotsAPreencher[i];
            const slotNumeroEl = slot.querySelector(".slot-number")!;
            const id = parseInt(slotNumeroEl.textContent?.replace("#", "") || "0", 10);
            const figurinha = porId.get(id)!;

            // Insere uma pequena espera fixa entre colagens para o efeito visual sequencial
            await new Promise(resolve => setTimeout(resolve, 150));

            const img = document.createElement("img");
            img.src = `${API_BASE_URL}${figurinha.imagem_url}`;
            img.alt = figurinha.nome;
            img.className = "sticker-img";

            img.onload = () => {
                slot.classList.add("slot-preenchido");
                coladasComSucesso++;

                // Toca som de colagem e joga confetes específicos da página correspondente
                playStickerPasteSound();

                const pageEl = slot.closest('.page');
                const isLeftPage = pageEl ? pageEl.classList.contains('page-left') : true;

                confetti({
                    particleCount: 15,
                    angle: isLeftPage ? 60 : 120,
                    spread: 45,
                    origin: { x: isLeftPage ? 0.15 : 0.85, y: 0.75 },
                    colors: ['#E6009E', '#A1006E', '#FF17A8', '#FAF5FA']
                });

                // Se todas as figurinhas mapeadas forem coladas com sucesso, dispara celebração geral
                if (coladasComSucesso === slotsAPreencher.length) {
                    setTimeout(() => {
                        dispararGrandeCelebracao();
                    }, 600);
                }
            };

            img.onerror = () => {
                console.warn(`Imagem não encontrada: ${figurinha.nome}`);
            };

            slot.insertBefore(img, slot.firstChild);
        }

        console.log(`✅ ${figurinhas.length} figurinhas carregadas da API!`);

    } catch (erro: any) {
        console.warn("⚠️  Não foi possível conectar à API do backend:", erro.message);
        console.info("ℹ️  Inicie o servidor: cd backend/dia-3 && uvicorn main:app --reload");
    }
}

// ===================================================
// INICIALIZAÇÃO E EVENTOS
// ===================================================

document.addEventListener("DOMContentLoaded", () => {
    const bookElement = document.getElementById("book") as HTMLElement | null;
    const btnPrev = document.getElementById("btn-prev") as HTMLButtonElement | null;
    const btnNext = document.getElementById("btn-next") as HTMLButtonElement | null;
    const soundToggle = document.getElementById("sound-toggle") as HTMLButtonElement | null;

    if (!bookElement || !soundToggle || !btnPrev || !btnNext) {
        console.error("Elementos fundamentais do DOM não foram encontrados.");
        return;
    }

    const iconOn = soundToggle.querySelector<SVGElement>(".sound-icon-on");
    const iconOff = soundToggle.querySelector<SVGElement>(".sound-icon-off");

    if (!iconOn || !iconOff) {
        console.error("Ícones de som não encontrados.");
        return;
    }

    // Inicializa a biblioteca PageFlip
    try {
        pageFlipInstance = new PageFlip(bookElement, {
            width: 550,
            height: 800,
            size: "stretch",
            minWidth: 315,
            maxWidth: 1000,
            minHeight: 420,
            maxHeight: 1350,
            drawShadow: true,
            maxShadowOpacity: 0.4,
            showCover: true,
            mobileScrollSupport: true,
            useMouseEvents: false, // Arraste customizado abaixo
            showPageCorners: false,
            disableFlipByClick: true,
            flippingTime: 800
        });

        // Carrega as páginas
        const pages = document.querySelectorAll<HTMLElement>(".page");
        pageFlipInstance.loadFromHTML(pages);

        // Estado de arraste personalizado
        let activeDragPage: { page: HTMLElement; index: number } | null = null;
        let isClicking = false;
        let startX = 0;
        let startY = 0;
        let dragStarted = false;

        // Otimização de arraste com requestAnimationFrame (throttling)
        let latestX = 0;
        let latestY = 0;
        let isTouchState = false;
        let ticking = false;

        const updateDragPosition = () => {
            if (dragStarted && pageFlipInstance && bookElement) {
                const bookRect = bookElement.getBoundingClientRect();
                const relX = latestX - bookRect.left;
                const relY = latestY - bookRect.top;
                pageFlipInstance.userMove({ x: relX, y: relY }, isTouchState);
            }
            ticking = false;
        };

        // Monitora o mousedown/touchstart em cada página
        pages.forEach((page, index) => {
            page.addEventListener("mousedown", (e: MouseEvent) => {
                const target = e.target as HTMLElement | null;
                if (!target || target.closest("button") || target.closest("a")) return;
                isClicking = true;
                startX = e.clientX;
                startY = e.clientY;
                dragStarted = false;
                activeDragPage = { page, index };
            });

            page.addEventListener("touchstart", (e: TouchEvent) => {
                const target = e.target as HTMLElement | null;
                if (!target || target.closest("button") || target.closest("a")) return;
                const touch = e.touches[0];
                isClicking = true;
                startX = touch.clientX;
                startY = touch.clientY;
                dragStarted = false;
                activeDragPage = { page, index };
            });
        });

        // Movimento de arraste físico
        const handleMove = (clientX: number, clientY: number, isTouch = false) => {
            if (!isClicking || !activeDragPage || !pageFlipInstance || !bookElement) return;

            latestX = clientX;
            latestY = clientY;
            isTouchState = isTouch;

            const deltaX = clientX - startX;
            const deltaY = clientY - startY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            const bookRect = bookElement.getBoundingClientRect();

            // Só ativa o flip se mover além do limite de 10px
            if (distance > 10 && !dragStarted) {
                dragStarted = true;
                let cornerX = 0;
                let cornerY = 0;

                const centerY = bookRect.top + bookRect.height / 2;
                if (startY < centerY) {
                    cornerY = 0; // Canto superior
                } else {
                    cornerY = bookRect.height; // Canto inferior
                }

                if (activeDragPage.index % 2 === 0) {
                    cornerX = bookRect.width; // Canto direito
                } else {
                    cornerX = 0; // Canto esquerdo
                }

                document.body.classList.add("dragging");
                pageFlipInstance.startUserTouch({ x: cornerX, y: cornerY });
            }

            if (dragStarted && !ticking) {
                requestAnimationFrame(updateDragPosition);
                ticking = true;
            }
        };

        const handleRelease = (clientX: number, clientY: number, isTouch = false) => {
            if (dragStarted && pageFlipInstance && bookElement) {
                const bookRect = bookElement.getBoundingClientRect();
                const relX = clientX - bookRect.left;
                const relY = clientY - bookRect.top;
                pageFlipInstance.userStop({ x: relX, y: relY }, isTouch);
            }
            isClicking = false;
            dragStarted = false;
            activeDragPage = null;
            document.body.classList.remove("dragging");
        };

        window.addEventListener("mousemove", (e: MouseEvent) => {
            handleMove(e.clientX, e.clientY, false);
        });

        window.addEventListener("touchmove", (e: TouchEvent) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                handleMove(touch.clientX, touch.clientY, true);
            }
        });

        window.addEventListener("mouseup", (e: MouseEvent) => {
            handleRelease(e.clientX, e.clientY, false);
        });

        window.addEventListener("touchend", (e: TouchEvent) => {
            const touch = e.changedTouches[0] || e.touches[0];
            if (touch) {
                handleRelease(touch.clientX, touch.clientY, true);
            } else {
                handleRelease(startX, startY, true);
            }
        });

        // Mostra o livro e preenche figurinhas
        bookElement.style.display = "block";
        preencherFigurinhas();

    } catch (error) {
        console.error("Erro ao inicializar a biblioteca PageFlip:", error);
    }

    // Eventos do controle de Som (Mute)
    soundToggle.addEventListener("click", () => {
        isMuted = !isMuted;
        if (isMuted) {
            iconOn.classList.add("hidden");
            iconOff.classList.remove("hidden");
        } else {
            iconOn.classList.remove("hidden");
            iconOff.classList.add("hidden");
        }
    });

    // Eventos do controle de Tema (Sol / Lua)
    const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement | null;
    if (themeToggle) {
        const iconSun = themeToggle.querySelector<SVGElement>(".theme-icon-sun");
        const iconMoon = themeToggle.querySelector<SVGElement>(".theme-icon-moon");

        // Restaura a preferência salva no localStorage
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            iconSun?.classList.remove("hidden"); // Mostra o Sol para poder voltar para o claro
            iconMoon?.classList.add("hidden");    // Esconde a Lua
        }

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            if (isDark) {
                iconSun?.classList.remove("hidden"); // Mostra o Sol
                iconMoon?.classList.add("hidden");    // Esconde a Lua
                localStorage.setItem("theme", "dark");
            } else {
                iconSun?.classList.add("hidden");    // Esconde o Sol
                iconMoon?.classList.remove("hidden"); // Mostra a Lua
                localStorage.setItem("theme", "light");
            }
        });
    }

    // Controles de áudio e navegação direcionais do PageFlip
    if (pageFlipInstance) {
        // Toca som de papel quando a página começa a virar
        pageFlipInstance.on("changeState", (e) => {
            if (e.data === "flipping") {
                playPaperTurnSound();
            }
        });

        // Esconde ou exibe setas conforme a página atual
        pageFlipInstance.on("flip", (e) => {
            const currentPage = e.data;
            const totalPages = pageFlipInstance!.getPageCount();

            // Esconde seta esquerda na capa
            if (currentPage === 0) {
                btnPrev.classList.add("hidden");
            } else {
                btnPrev.classList.remove("hidden");
            }

            // Esconde seta direita na contracapa
            if (currentPage === totalPages - 1) {
                btnNext.classList.add("hidden");
            } else {
                btnNext.classList.remove("hidden");
            }
        });

        // Navegação ao clicar nas setas
        btnPrev.addEventListener("click", () => {
            pageFlipInstance!.flipPrev();
        });

        btnNext.addEventListener("click", () => {
            pageFlipInstance!.flipNext();
        });

        // Navegação pelo teclado (setas esquerda e direita)
        document.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") {
                pageFlipInstance!.flipPrev();
            } else if (e.key === "ArrowRight") {
                pageFlipInstance!.flipNext();
            }
        });

        // Inicialmente oculta seta esquerda (página 0)
        btnPrev.classList.add("hidden");
    }
});
