        function switchTab(sectionId) {
            const sections = document.querySelectorAll('.page-section');
            sections.forEach(sec => sec.classList.remove('active-section'));

            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active-section');
            }

            const navLinksList = document.querySelectorAll('.nav-link');
            navLinksList.forEach(link => link.classList.remove('active'));

            const activeNav = Array.from(navLinksList).find(link => link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId));
            if (activeNav) {
                activeNav.classList.add('active');
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Screen size ke mutabiq mobile ya desktop ki image ko handle karna
        function handleScreenLayout() {
            const mobileImg = document.querySelector('.mobile-direct-img');
            const desktopImg = document.querySelector('.desktop-img-side');

            if (window.innerWidth <= 900) {
                if(mobileImg) mobileImg.style.display = 'flex';
                if(desktopImg) desktopImg.style.display = 'none';
            } else {
                if(mobileImg) mobileImg.style.display = 'none';
                if(desktopImg) desktopImg.style.display = 'flex';
            }
        }

        window.addEventListener('resize', handleScreenLayout);
        window.addEventListener('load', handleScreenLayout);

        // Explore More Modal Handlers
        function openExploreModal() {
            document.getElementById('exploreModal').classList.add('active');
        }

        function closeExploreModal() {
            document.getElementById('exploreModal').classList.remove('active');
        }

        function navigateToSection(sectionId) {
            closeExploreModal();
            switchTab(sectionId);
        }

        // AI Chatbot Logic
        const chatPhone = '<span class="ai-phone-link" onclick="openPhoneModal(\'0339 0133297\', \'+923390133297\')">0339 0133297</span>';
        const chatEmail = '<a href="https://mail.google.com/mail/?view=cm&fs=1&to=pakbytetechnology@gmail.com" target="_blank" class="ai-gmail-link">Gmail Inbox</a>';

        function toggleAIChat() {
            const chatContainer = document.getElementById('aiChatContainer');
            chatContainer.classList.toggle('active');
        }

        function sendQuickQuery(topic) {
            appendMessage(topic, 'user');
            setTimeout(() => {
                let reply = "";
                if(topic.includes('Shopify')) {
                    reply = `Muhammad Ali Ashfaq ek expert Shopify Developer hain jo high-converting aur responsive stores banate hain. Mazeed details ke liye aap unhein WhatsApp (${chatPhone}) par rabta kar sakte hain ya apna email ${chatEmail} ke zariye bhej sakte hain.`;
                } else if(topic.includes('Video')) {
                    reply = `Video editing services mein Reels, TikToks, YouTube Shorts aur high-impact ad creatives shamil hain. Aap contact section se ya ${chatPhone} par click karke direct baat kar sakte hain!`;
                } else if(topic.includes('Forex')) {
                    reply = "Ali daily accurate technical analysis aur 85%+ accuracy ke sath Forex trading signals (khaas tor par Gold XAUUSD) provide karte hain.";
                } else if(topic.includes('Contact')) {
                    reply = `Aap Ali se direct ${chatPhone} par call ya WhatsApp ke zariye 24/7 rabta kar sakte hain, ya direct ${chatEmail} khol kar email bhej sakte hain.`;
                }
                appendMessage(reply, 'bot');
            }, 500);
        }

        function sendUserMessage() {
            const input = document.getElementById('aiUserInput');
            const text = input.value.trim();
            if(!text) return;

            appendMessage(text, 'user');
            input.value = '';

            setTimeout(() => {
                let lower = text.toLowerCase();
                let botReply = `Aapke is sawal ke liye shukriya! Mazeed tafseel ke liye aap direct Muhammad Ali se WhatsApp par rabta karein: ${chatPhone} ya apna ${chatEmail} open karein.`;

                if(lower.includes('price') || lower.includes('cost') || lower.includes('charges')) {
                    botReply = `Prices project ki requirements par depend karti hain. Aap apne project ki detail WhatsApp (${chatPhone}) par share karke discount quotation le sakte hain.`;
                } else if(lower.includes('hello') || lower.includes('hi') || b_match(lower)) {
                    botReply = "Salam! Main aapki kis tarah madad kar sakta hoon? Aap hamari neechay di gayi services mein se kisi par bhi click kar sakte hain.";
                }

                appendMessage(botReply, 'bot');
            }, 600);
        }

        function b_match(str) {
            return str.includes('salam') || str.includes('hey');
        }

        function handleAIKeypress(e) {
            if(e.key === 'Enter') {
                sendUserMessage();
            }
        }

        function appendMessage(text, sender) {
            const chatBody = document.getElementById('aiChatBody');
            const msgDiv = document.createElement('div');
            msgDiv.className = `chat-message ${sender}`;
            if (sender === 'user') msgDiv.textContent = text;
            else msgDiv.innerHTML = text;
            chatBody.appendChild(msgDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function openPhoneModal(displayNum, intNum) {
            document.getElementById('modalNumberTitle').innerText = displayNum;
            document.getElementById('callOption').href = "tel:" + intNum;
            document.getElementById('waCallOption').href = "https://wa.me/" + intNum.replace('+', '');
            document.getElementById('msgOption').href = "sms:" + intNum;
            document.getElementById('waMsgOption').href = "https://api.whatsapp.com/send?phone=" + intNum.replace('+', '');
            document.getElementById('phoneModal').classList.add('active');
        }

        function closePhoneModal() {
            document.getElementById('phoneModal').classList.remove('active');
        }

        window.onclick = function(event) {
            const phoneModal = document.getElementById('phoneModal');
            const exploreModal = document.getElementById('exploreModal');

            if (event.target == phoneModal) closePhoneModal();
            if (event.target == exploreModal) closeExploreModal();
        }
