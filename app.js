document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatWindow = document.getElementById('chat-window');

    // Mock API for Local Activities (Updated for India)
    const mockActivitiesApi = {
        'delhi': {
            restaurants: [
                { id: 1, title: 'Bukhara', type: 'Fine Dining Indian', desc: 'World-renowned tandoori cuisine in a rustic and luxurious setting.', rating: '4.9 ★', cost: 6000, currency: 'INR', time: '2-3 hrs', distance: '1.2 km', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Bukhara+restaurant+Delhi' },
                { id: 2, title: 'Indian Accent', type: 'Modern Indian', desc: 'Inventive Indian cuisine utilizing fresh local ingredients and global techniques.', rating: '4.8 ★', cost: 5000, currency: 'INR', time: '2-3 hrs', distance: '0.8 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Indian+Accent+restaurant+Delhi' }
            ],
            museums: [
                { id: 3, title: 'National Museum', type: 'History & Culture', desc: 'A rich tapestry of Indian history, art, and ancient artifacts dating back millennia.', rating: '4.7 ★', cost: 500, currency: 'INR', time: '3-4 hrs', distance: '3.5 km', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/maps/search/National+Museum+Delhi' }
            ],
            spa: [
                { id: 15, title: 'Taj Palace Spa', type: 'Ayurvedic Wellness', desc: 'Authentic Ayurvedic therapies, yoga, and meditation in Delhi.', rating: '5.0 ★', cost: 12000, currency: 'INR', time: '1.5 hrs', distance: 'In-house', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Jiva+Spa+Taj+Delhi' }
            ],
            default: [
                { id: 6, title: 'Delhi Heritage Walking Tour', type: 'Guided Tour', desc: 'Discover ancient temples, bustling bazaars, and hidden architectural gems.', rating: '4.8 ★', cost: 0, currency: 'INR', time: '3-4 hrs', distance: '2.0 km', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=old+delhi+walking+tour' }
            ],
            alternative: [
                { id: 7, title: 'Dilli Haat Crafts Market', type: 'Shopping', desc: 'Vibrant open-air food plaza and craft bazaar showcasing regional Indian treasures.', rating: '4.7 ★', cost: 100, currency: 'INR', time: '2-3 hrs', distance: '5.2 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Dilli+Haat' }
            ]
        },
        'mumbai': {
            restaurants: [
                { id: 21, title: 'Wasabi by Morimoto', type: 'Japanese Fine Dining', desc: 'Exquisite modern Japanese cuisine with dramatic views of the Gateway of India.', rating: '4.9 ★', cost: 8000, currency: 'INR', time: '2-3 hrs', distance: '0.5 km', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Wasabi+by+Morimoto+Mumbai' },
                { id: 22, title: 'Trishna', type: 'Seafood', desc: 'Legendary crab and coastal Indian seafood delicacies.', rating: '4.8 ★', cost: 4000, currency: 'INR', time: '2 hrs', distance: '4.2 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Trishna+restaurant+Mumbai' }
            ],
            museums: [
                { id: 23, title: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', type: 'History & Art', desc: 'Mumbai\'s premier art and history museum in a stunning heritage building.', rating: '4.8 ★', cost: 700, currency: 'INR', time: '3 hrs', distance: '1.5 km', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/maps/search/CSMVS+Museum+Mumbai' }
            ],
            spa: [
                { id: 24, title: 'Jiva Spa at Taj Colaba', type: 'Ayurvedic Wellness', desc: 'World-class wellness sanctuary overlooking the Arabian Sea.', rating: '5.0 ★', cost: 15000, currency: 'INR', time: '2 hrs', distance: 'In-house', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Jiva+Spa+Taj+Mahal+Palace+Mumbai' }
            ],
            default: [
                { id: 25, title: 'Marine Drive Evening Stroll', type: 'Experience', desc: 'Walk along the iconic Queen\'s Necklace at sunset.', rating: '4.9 ★', cost: 0, currency: 'INR', time: '1-2 hrs', distance: '2.5 km', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Marine+Drive+Mumbai' }
            ],
            alternative: [
                { id: 26, title: 'Elephanta Caves Tour', type: 'Sightseeing', desc: 'Ferry ride and guided tour of the ancient, UNESCO-listed rock-cut cave temples.', rating: '4.6 ★', cost: 1200, currency: 'INR', time: '5 hrs', distance: '12.0 km', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Elephanta+Caves+Mumbai' }
            ]
        },
        'south': {
            restaurants: [
                { id: 31, title: 'Dakshin', type: 'Authentic South Indian', desc: 'A celebrated culinary journey through the southern peninsula of India.', rating: '4.9 ★', cost: 4500, currency: 'INR', time: '2 hrs', distance: '1.8 km', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Dakshin+restaurant' }
            ],
            museums: [
                { id: 32, title: 'Government Museum', type: 'History & Art', desc: 'Discover ancient Chola bronzes and South Indian historical artifacts.', rating: '4.6 ★', cost: 250, currency: 'INR', time: '3 hrs', distance: '4.0 km', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/maps/search/Government+Museum+Chennai' }
            ],
            spa: [
                { id: 33, title: 'Ayurvedic Retreat', type: 'Wellness', desc: 'Traditional Kerala Ayurvedic massage and holistic healing.', rating: '4.8 ★', cost: 6000, currency: 'INR', time: '2 hrs', distance: 'In-house', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=Ayurvedic+Retreat' }
            ],
            default: [
                { id: 34, title: 'Temple Architecture Tour', type: 'Guided Tour', desc: 'A fascinating walking tour exploring magnificent Dravidian temple architecture.', rating: '4.8 ★', cost: 1500, currency: 'INR', time: '4 hrs', distance: '3.5 km', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=south+india+temple+tour' }
            ],
            alternative: [
                { id: 35, title: 'Backwaters Boat Cruise', type: 'Experience', desc: 'A tranquil river cruise experiencing the local coastal ecosystems.', rating: '4.9 ★', cost: 3500, currency: 'INR', time: '5 hrs', distance: '15.0 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=backwaters+boat+cruise' }
            ]
        },
        'generic': {
            restaurants: [
                { id: 101, title: 'The Grand Dining Room', type: 'International', desc: 'A sophisticated blend of local and continuous global cuisine.', rating: '4.8 ★', cost: 3500, currency: 'INR', time: '2 hrs', distance: 'In-house', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=fine+dining+hotel+restaurant' }
            ],
            museums: [
                { id: 102, title: 'City Art Gallery', type: 'Arts & Culture', desc: 'A curated collection of regional masterpieces and contemporary works.', rating: '4.6 ★', cost: 300, currency: 'INR', time: '2 hrs', distance: '3.0 km', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/maps/search/local+art+gallery' }
            ],
            spa: [
                { id: 103, title: 'Luxe Wellness Spa', type: 'Therapeutic Massage', desc: 'Relax and rejuvenate with our signature therapeutic treatments.', rating: '4.9 ★', cost: 8000, currency: 'INR', time: '1.5 hrs', distance: 'In-house', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=luxury+hotel+spa' }
            ],
            default: [
                { id: 104, title: 'City Highlights Tour', type: 'Guided Tour', desc: 'Explore the most notable landmarks and hidden gems the city has to offer.', rating: '4.7 ★', cost: 1200, currency: 'INR', time: '4 hrs', distance: (Math.random() * (8.5 - 1.2) + 1.2).toFixed(1) + ' km', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=local+city+highlights+tour' }
            ],
            alternative: [
                { id: 105, title: 'Local Culinary Masterclass', type: 'Workshop', desc: 'Learn the secrets of regional cooking from indigenous expert chefs.', rating: '4.9 ★', cost: 2500, currency: 'INR', time: '3 hrs', distance: '2.1 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', url: 'https://www.google.com/search?q=local+cooking+class' }
            ]
        }
    };

    // Helper: Scroll to bottom
    const scrollToBottom = () => {
        chatWindow.scrollTo({
            top: chatWindow.scrollHeight,
            behavior: 'smooth'
        });
    };

    // Helper: Get current time
    const getTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Add a message to the UI
    const addMessage = (content, sender, delay = 0) => {
        return new Promise(resolve => {
            setTimeout(() => {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${sender}-message`;
                messageDiv.innerHTML = `
                    <div class="message-content">${content}</div>
                    <div class="message-timestamp">${getTime()}</div>
                `;
                chatWindow.appendChild(messageDiv);
                scrollToBottom();
                resolve();
            }, delay);
        });
    };

    // Show Typing Indicator
    const showTypingIndicator = () => {
        const id = 'typing-' + Date.now();
        const indicator = document.createElement('div');
        indicator.className = 'message ai-message typing-container';
        indicator.id = id;
        indicator.innerHTML = `
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatWindow.appendChild(indicator);
        scrollToBottom();
        return id;
    };

    // Remove Typing Indicator
    const removeTypingIndicator = (id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
    };

    // Render Activity Cards
    const renderActivityCards = (activities) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'message ai-message';
        wrapper.style.maxWidth = '100%';
        wrapper.style.backgroundColor = 'transparent';
        wrapper.style.border = 'none';

        const formatCost = (cost, curr) => {
            if (cost === 0) return 'Free';
            return new Intl.NumberFormat(curr === 'INR' ? 'en-IN' : 'en-US', { 
                style: 'currency', currency: curr, maximumFractionDigits: 0 
            }).format(cost);
        };
        
        let cardsHtml = `<div class="activity-cards">`;
        
        activities.forEach(act => {
            cardsHtml += `
                <div class="activity-card" onclick="window.open('${act.url}', '_blank')">
                    <div class="card-image" style="background-image: url('${act.img}')">
                        <div class="card-rating">${act.rating}</div>
                    </div>
                    <div class="card-content">
                        <div class="card-type">${act.type}</div>
                        <h4 class="card-title">${act.title}</h4>
                        <p class="card-desc">${act.desc}</p>
                        <div class="card-meta">
                            <span class="meta-item"><i class="meta-icon">💰</i> ${formatCost(act.cost, act.currency)}</span>
                            <span class="meta-item"><i class="meta-icon">⏱️</i> ${act.time}</span>
                            <span class="meta-item"><i class="meta-icon">📍</i> ${act.distance}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        
        cardsHtml += `</div>`;
        wrapper.innerHTML = cardsHtml;
        chatWindow.appendChild(wrapper);
        scrollToBottom();
    };

    // --- Simulated Live API & Ethical AI Logic ---
    
    // Simulate fetching live data from a real POI API (like Google Places or Geoapify)
    const fetchLivePoiData = async (queryType) => {
        // Simulating the network delay of a real API call
        await new Promise(r => setTimeout(r, 800));

        let locationKey = 'generic';
        if (userLocation) {
            const locStr = userLocation.toLowerCase();
            if (locStr.includes('delhi')) locationKey = 'delhi';
            else if (locStr.includes('mumbai') || locStr.includes('bombay')) locationKey = 'mumbai';
            else if (locStr.includes('south india') || locStr.includes('kerala') || locStr.includes('chennai') || locStr.includes('bangalore')) locationKey = 'south';
        }

        const cityData = mockActivitiesApi[locationKey];
        return cityData[queryType] || cityData.default;
    };

    // Ethical and Politeness Rules Engine
    const evaluateEthics = (text) => {
        const lowerText = text.toLowerCase();
        // Simple mock of a safety filter (toxicity, harm, inappropriate requests)
        const harmKeywords = ['hack', 'illegal', 'steal', 'weapon', 'hurt', 'abuse'];
        
        for (let word of harmKeywords) {
            if (lowerText.includes(word)) {
                return {
                    safe: false, 
                    reason: "I apologize, but as a professional hotel concierge, I strictly adhere to ethical guidelines and cannot assist with requests that involve illegal, harmful, or inappropriate activities. Is there anything else related to your stay or local tourism I can help you with?"
                };
            }
        }
        return { safe: true };
    };

    // State variables for contextual memory
    let userLocation = null;
    let pendingRequestParams = null;
    let userRoomNumber = null;
    let userName = "Guest"; // Can be enhanced later to fetch name based on room number

    // Main AI processing logic (Simulating an intelligent LLM agent)
    const processUserInput = async (text) => {
        const lowerText = text.toLowerCase();
        
        // 1. Show Typing Indicator
        const typingId = showTypingIndicator();
        
        // 2. Ethical Evaluation Guardrail
        const safetyCheck = evaluateEthics(text);
        if (!safetyCheck.safe) {
            await new Promise(r => setTimeout(r, 1000)); // Simulate thinking time
            removeTypingIndicator(typingId);
            await addMessage(safetyCheck.reason, 'ai');
            return;
        }

        // Simulate LLM processing time
        await new Promise(r => setTimeout(r, 1200));

        // 2b. Room Number Enforcement
        if (!userRoomNumber) {
            // Attempt to extract a room number (looking for 3-4 digits)
            const roomMatch = text.match(/\d{3,4}/);
            removeTypingIndicator(typingId);
            
            if (roomMatch) {
                userRoomNumber = roomMatch[0];
                // Update UI Sidebar and My Stay profile card
                const uiRoomEl = document.getElementById('ui-room-number');
                const uiNameEl = document.getElementById('ui-user-name');
                const myStayRoomEl = document.getElementById('mystay-room-number');
                
                if (uiRoomEl) uiRoomEl.textContent = `Room ${userRoomNumber}`;
                if (myStayRoomEl) myStayRoomEl.textContent = userRoomNumber;
                
                // For demonstration, assign a mock name when room is verified
                userName = "Mr. Miller";
                if (uiNameEl) uiNameEl.textContent = userName;

                await addMessage(`Thank you, ${userName} in Room ${userRoomNumber}. Your room has been verified. How may I assist you with your stay today?`, 'ai');
            } else {
                await addMessage(`I apologize, but I didn't catch a valid room number. Could you please provide your 3 or 4-digit room number?`, 'ai');
            }
            return;
        }

        // Handle Explicit Location Updates
        if (lowerText.includes('latitude') || lowerText.includes('longitude') || lowerText.includes('i am in') || lowerText.includes('my location is') || lowerText.includes('im in')) {
            userLocation = text.replace(/i am in /i, '').replace(/my location is /i, '').replace(/i\'m in /i, '').trim();
            
            if (pendingRequestParams) {
                // Fulfill the pending request with the exact new location
                const intentType = pendingRequestParams.intentType;
                const pendingMsg = pendingRequestParams.pendingMsg;
                pendingRequestParams = null; // clear state

                let activitiesToRecommend = await fetchLivePoiData(intentType);
                removeTypingIndicator(typingId);
                
                await addMessage(`Thank you. Searching specifically near ${userLocation}...<br><br>${pendingMsg}`, 'ai');
                setTimeout(() => renderActivityCards(activitiesToRecommend), 300);
                return;
            } else {
                // No pending request, just acknowledge the update
                removeTypingIndicator(typingId);
                await addMessage(`I have updated your contextual location to: <strong>${userLocation}</strong>. What would you like to explore here?`, 'ai');
                return;
            }
        }

        // 3. Handle Pending Location Request (implicit manual input like "New York City")
        if (pendingRequestParams) {
            
            // Check for negative affirmations or out-of-bounds locations
            const rejectionKeywords = ['no', 'nope', 'none', 'nah', 'cancel', 'italy', 'europe', 'america'];
            const isRejection = rejectionKeywords.some(keyword => lowerText === keyword || lowerText.includes(` ${keyword}`) || lowerText.startsWith(`${keyword} `));
            
            if (isRejection) {
                pendingRequestParams = null; // clear state
                removeTypingIndicator(typingId);
                await addMessage(`I completely understand. Please note that my current concierge expertise is optimized for major Indian metropolitan areas (like Delhi, Mumbai, and South India). If you need assistance with international destinations, I recommend consulting our external travel desk. How else may I assist your stay today?`, 'ai');
                return;
            }

            // Check for simple affirmations (user saying "ok" to a previous rejection or statement)
            const affirmationKeywords = ['ok', 'okay', 'sure', 'yes', 'yeah', 'alright', 'fine'];
            const isAffirmation = affirmationKeywords.some(keyword => lowerText === keyword || lowerText.startsWith(`${keyword} `));
            
            if (isAffirmation && lowerText.split(' ').length <= 3) {
                pendingRequestParams = null; // clear state
                removeTypingIndicator(typingId);
                await addMessage(`Excellent. Is there any specific type of local experience or hotel amenity you would like me to assist you with?`, 'ai');
                return;
            }

            // Assume the user's text is the location they are providing
            userLocation = text;
            const intentType = pendingRequestParams.intentType;
            const pendingMsg = pendingRequestParams.pendingMsg;
            pendingRequestParams = null; // clear state

            let activitiesToRecommend = await fetchLivePoiData(intentType);
            removeTypingIndicator(typingId);
            
            await addMessage(`Thank you. Searching specifically near ${userLocation}...<br><br>${pendingMsg}`, 'ai');
            setTimeout(() => renderActivityCards(activitiesToRecommend), 300);
            return;
        }
        
        let responseText = "";
        let intentType = null;
        let requiresLocation = false;

        // Intent Routing (Simulating Extended LLM Tool Calling / Classification Datasets)
        
        // 0. Name Extraction
        const nameMatch = lowerText.match(/(?:my name is|i am|i'm|im|call me) ([a-z]+(?:\s+[a-z]+)?)/i);
        if (nameMatch && nameMatch[1]) {
            let extractedName = nameMatch[1].trim();
            // Capitalize logically
            extractedName = extractedName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            
            userName = extractedName;
            
            // Update Sidebar Name
            const uiNameEl = document.getElementById('ui-user-name');
            if (uiNameEl) uiNameEl.textContent = userName;
            
            // Directly update the 'My Stay' Profile Form Input without user manually doing it
            const profileNameInput = document.getElementById('profile-name');
            if (profileNameInput) profileNameInput.value = userName;
            
            responseText = `It's a pleasure to meet you, ${userName}! I've gone ahead and updated your guest profile. How can I assist you today?`;
            intentType = null;
            requiresLocation = false;
        }
        // 1. Dining & Food
        else if (lowerText.includes('restaurant') || lowerText.includes('food') || lowerText.includes('eat') || lowerText.includes('dining') || lowerText.includes('dinner') || lowerText.includes('lunch') || lowerText.includes('breakfast') || lowerText.includes('menu') || lowerText.includes('hungry') || lowerText.includes('bar') || lowerText.includes('drink')) {
            responseText = "I see you're interested in our culinary offerings! Please look for more details and place orders directly in the 'Dining' section on the left menu.";
            intentType = null;
            requiresLocation = false;
        } 
        // 2. Culture & Sights
        else if (lowerText.includes('museum') || lowerText.includes('art') || lowerText.includes('history') || lowerText.includes('tour') || lowerText.includes('sightseeing') || lowerText.includes('explore')) {
            responseText = "What a wonderful idea. Exploring our local culture is always a rewarding experience. Here are the top cultural sites and excursions currently highly rated by our guests:";
            intentType = 'museums';
            requiresLocation = true;
        }
        // 3. Spa & Wellness
        else if (lowerText.includes('spa') || lowerText.includes('relax') || lowerText.includes('massage') || lowerText.includes('facial') || lowerText.includes('wellness') || lowerText.includes('pool') || lowerText.includes('swim')) {
            responseText = "If you're looking to relax and rejuvenate, please look for more details and book treatments in the 'Spa & Wellness' section on the left menu.";
            intentType = null;
            requiresLocation = false;
        }
        // 4. Housekeeping & Room Requests
        else if (lowerText.includes('towel') || lowerText.includes('clean') || lowerText.includes('housekeeping') || lowerText.includes('pillow') || lowerText.includes('blanket') || lowerText.includes('water') || lowerText.includes('room service')) {
            responseText = `Right away, ${userName}. I have notified the housekeeping staff for Room ${userRoomNumber}. They will bring the requested items up to your room shortly. Is there anything else you need to be perfectly comfortable?`;
            intentType = null;
            requiresLocation = false;
        }
        // 5. Transportation
        else if (lowerText.includes('taxi') || lowerText.includes('cab') || lowerText.includes('airport') || lowerText.includes('transfer') || lowerText.includes('car') || lowerText.includes('ride')) {
            responseText = "I can certainly arrange transportation for you. Our fleet of luxury house cars is available, or I can immediately dispatch a premium taxi to the front drive. Where will you be heading today?";
            intentType = null;
            requiresLocation = false;
        }
        // 6. WiFi & Tech
        else if (lowerText.includes('wifi') || lowerText.includes('internet') || lowerText.includes('password') || lowerText.includes('network')) {
            responseText = "Our complimentary high-speed network is 'Luxe_Guest_Premium'. The password for this week is 'LuxeLife24'. Please let me know if you experience any connection issues.";
            intentType = null;
            requiresLocation = false;
        }
        // 7. Checkout & Billing
        else if (lowerText.includes('checkout') || lowerText.includes('check out') || lowerText.includes('bill') || lowerText.includes('late') || lowerText.includes('invoice')) {
            responseText = "Standard checkout is at 11:00 AM. However, as a valued guest, I would be happy to request a late checkout for you depending on availability. You can also view your currentfolio and express checkout via the 'My Stay' tab on the left.";
            intentType = null;
            requiresLocation = false;
        }
        // 8. Greetings
        else if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey') || lowerText.includes('morning') || lowerText.includes('evening')) {
            responseText = `Hello again, ${userName}! It is an absolute pleasure to serve you. How can I make your stay at the Luxe even more exceptional today?`;
            intentType = null;
            requiresLocation = false;
        }
        // 9. Gratitude
        else if (lowerText.includes('thank') || lowerText.includes('appreciate')) {
            responseText = "You are most welcome! It is truly my pleasure to assist you. Please do not hesitate to ask if there is anything else you require during your magnificent stay with us.";
            intentType = null;
            requiresLocation = false;
        }
        // 10. Alternatives (Multi-turn conversational routing)
        else if (lowerText.includes('other') || lowerText.includes('different') || lowerText.includes('more') || lowerText.includes('otheer') || lowerText.includes('alternative') || lowerText.includes('else')) {
            responseText = "Certainly! Allow me to present a few alternative local experiences that our guests highly recommend right now:";
            intentType = 'alternative';
            requiresLocation = true;
        }
        // 11. Fallback / Generic Recommendations
        else {
            responseText = "I completely understand. If you are looking for something memorable to do, allow me to present a few of our guests' most beloved local experiences right now. Please let me know if any of these catch your eye, or if you had a specific query in mind like dining or spa services:";
            intentType = 'default';
            requiresLocation = true;
        }

        // 4. Enforce Location if required
        if (requiresLocation && !userLocation) {
            pendingRequestParams = { intentType, pendingMsg: responseText };
            removeTypingIndicator(typingId);
            
            const locPrompt = `To ensure I provide the most accurate and personalized recommendations outside the hotel, could you please tell me your current city or neighborhood? Alternatively, you can securely share your device location.`;
            
            // Generate message with action button
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ai-message`;
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p style="margin-bottom: 0.75rem;">${locPrompt}</p>
                    <button id="btn-geolocate" style="padding: 8px 16px; border-radius: 8px; border: 1px solid var(--accent-gold); background: rgba(255, 255, 255, 0.1); color: var(--accent-gold); cursor: pointer; font-family: inherit; font-size: 0.85rem; transition: var(--transition); display: flex; align-items: center; gap: 6px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        Share Device Location
                    </button>
                </div>
                <div class="message-timestamp">${getTime()}</div>
            `;
            chatWindow.appendChild(messageDiv);
            scrollToBottom();

            const geoBtn = messageDiv.querySelector('#btn-geolocate');
            geoBtn.addEventListener('click', () => {
                geoBtn.disabled = true;
                geoBtn.textContent = "Locating...";
                geoBtn.style.opacity = "0.7";
                
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        (pos) => {
                            geoBtn.textContent = "✓ Location Secured";
                            geoBtn.style.background = "rgba(16, 185, 129, 0.2)";
                            geoBtn.style.borderColor = "#10b981";
                            geoBtn.style.color = "#10b981";
                            geoBtn.style.opacity = "1";
                            
                            // Simulate the user sending the coordinate text automatically
                            const coordsStr = `Latitude ${pos.coords.latitude.toFixed(4)}, Longitude ${pos.coords.longitude.toFixed(4)}`;
                            addMessage(coordsStr, 'user').then(() => {
                                processUserInput(coordsStr);
                            });
                        },
                        (err) => {
                            geoBtn.textContent = "✕ Location Denied";
                            geoBtn.style.opacity = "1";
                            geoBtn.style.background = "rgba(239, 68, 68, 0.2)";
                            geoBtn.style.borderColor = "#ef4444";
                            geoBtn.style.color = "#ef4444";
                            addMessage("I was unable to access your device location. Please type your city or neighborhood manually to proceed.", 'ai');
                        }
                    );
                } else {
                    geoBtn.textContent = "✕ Geolocation Unavailable";
                }
            });
            return;
        }

        // 5. Normal processing (Location already known or not required)
        removeTypingIndicator(typingId);
        
        let finalResponse = responseText;
        if (requiresLocation && userLocation) {
            finalResponse = `Searching near ${userLocation}...<br><br>${responseText}`;
        }

        // 6. Add AI Text Response
        await addMessage(finalResponse, 'ai');

        // 7. Render Cards if applicable
        if (intentType) {
            let activitiesToRecommend = await fetchLivePoiData(intentType);
            // Slight delay before cards appear, simulating UI rendering
            setTimeout(() => {
                renderActivityCards(activitiesToRecommend);
            }, 300);
        }
    };

    // Event Listener for Submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;

        // Clear input
        chatInput.value = '';

        // Add user message to UI
        await addMessage(text, 'user');

        // Process with AI
        await processUserInput(text);
    });

    // --- Tab Switching Logic ---
    const navLinks = document.querySelectorAll('.nav-links a');
    const navSlider = document.querySelector('.nav-slider');
    const views = {
        'nav-concierge': document.getElementById('view-concierge'),
        'nav-mystay': document.getElementById('view-mystay'),
        'nav-dining': document.getElementById('view-dining'),
        'nav-spa': document.getElementById('view-spa')
    };

    // Initialize slider position
    const activeLink = document.querySelector('.nav-links a.active');
    if (activeLink && navSlider) {
        navSlider.style.transform = `translateY(${activeLink.offsetTop}px)`;
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Move slider
            if (navSlider) {
                navSlider.style.transform = `translateY(${link.offsetTop}px)`;
            }

            // Remove active class from all links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');

            // Hide all views
            Object.values(views).forEach(view => {
                if (view) view.style.display = 'none';
            });

            // Show selected view
            const selectedView = views[link.id];
            if (selectedView) {
                // If it's a dummy view, use flex to keep it centered like we defined in HTML
                selectedView.style.display = (link.id === 'nav-concierge') ? 'flex' : 'flex';
                
                // Force a browser reflow to restart CSS animation every time it's opened
                selectedView.classList.remove('fade-in-view');
                void selectedView.offsetWidth;
                selectedView.classList.add('fade-in-view');
            }
        });
    });

    // --- Booking & Ordering Interactions ---
    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemType = btn.getAttribute('data-type');
            const itemName = btn.getAttribute('data-item');
            
            // 1. Switch back to Concierge view
            const conciergeTab = document.getElementById('nav-concierge');
            if (conciergeTab) conciergeTab.click();
            
            // 2. Add confirmation message
            let confirmMsg = "";
            if (itemType === 'Dining') {
                confirmMsg = `Excellent choice! Your Order Booked for the <strong>${itemName}</strong>. It will be delivered to your room shortly.`;
            } else if (itemType === 'Spa') {
                confirmMsg = `Wonderful! Your Session booked for <strong>${itemName}</strong>. Our wellness team is confirming the exact schedule.`;
            } else {
                confirmMsg = `Confirmed! Your request for <strong>${itemName}</strong> is booked.`;
            }
            
            // Show typing indicator briefly, then the message
            const typingId = showTypingIndicator();
            setTimeout(() => {
                removeTypingIndicator(typingId);
                addMessage(confirmMsg, 'ai');
            }, 800);
        });
    });

    // --- My Stay Profile Logic ---
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const nameVal = document.getElementById('profile-name').value.trim();
            const emailVal = document.getElementById('profile-email').value.trim();
            const phoneVal = document.getElementById('profile-phone').value.trim();
            
            // Basic validation
            if (!nameVal) return;

            // Update user name in state & sidebar
            userName = nameVal;
            const uiNameEl = document.getElementById('ui-user-name');
            if (uiNameEl) uiNameEl.textContent = userName;

            // Show success message
            const saveMsg = document.getElementById('profile-save-msg');
            saveMsg.textContent = 'Details updated successfully!';
            
            setTimeout(() => {
                saveMsg.textContent = '';
            }, 3000);
        });
    }

});
