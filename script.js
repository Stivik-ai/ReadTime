
            function calculate() {
                const text = document.getElementById("textInput").value.trim();
                const wpm = document.getElementById("speed").value || 1;
                const wordCountDisplay = document.getElementById("wordCount");
                const timeDisplay = document.getElementById("timeResult");

                if (!text) {
                    wordCountDisplay.innerText = "0";
                    timeDisplay.innerText = "0 min 0 sek";
                    return;
                }

                const words = text
                    .split(/\s+/)
                    .filter((w) => w.length > 0).length;
                const totalSeconds = Math.round((words / wpm) * 60);

                const mins = Math.floor(totalSeconds / 60);
                const secs = totalSeconds % 60;

                wordCountDisplay.innerText = words;
                timeDisplay.innerText = `${mins} min ${secs} sek`;
            }
