// Simbot AI Chatbot - Full Training Dataset
const trainingData = [
    // 👋 GREETING (10)
    {
        intent: "greeting",
        patterns: ["hi", "hello", "hey", "good day", "yo", "heya", "hello there", "hi simbot", "hey bot", "morning", "good morning", "good afternoon", "good evening", "greetings", "what's up", "sup"],
        responses: [
            "Welcome to Mthwesi Group! How can I assist you today?",
            "Hello! Welcome to Mthwesi Group. I'm Simbot, how can I help you?",
            "Hey there! Great to have you here at Mthwesi Group!"
        ]
    },
    // 🧾 BUSINESS INFO (10)
    {
        intent: "about",
        patterns: ["about you", "who are you", "what is mthwesi", "company info", "tell me about mthwesi group", "history", "background", "your story", "who owns this", "what do you do", "mthwesi group", "about mthwesi", "what is mthwesi group", "tell me about yourself"],
        responses: [
            "Mthwesi Group was founded in 2008 and focuses on empowering communities through digital platforms and local commerce.",
            "Mthwesi Group (PTY) LTD is a premium South African company specializing in food products and marketplace platforms.",
            "We're a company built on family passion since 2008, now offering Mthwesi Market and Culinary Vault brands."
        ]
    },
    // 🛍 PRODUCTS (15)
    {
        intent: "products",
        patterns: ["products", "what do you sell", "items", "catalog", "what do you have", "list products", "show products", "your goods", "offerings", "inventory", "product list", "available items", "what can i buy", "stock", "sell", "food products", "canned food", "what products do you offer"],
        responses: [
            "We offer Culinary Vault Fruit Cocktail and Peach Halves. Would you like more details?",
            "Our main products are Culinary Vault Fruit Cocktail and Peach Halves - premium canned fruits. Visit our Products page for more!",
            "We specialize in premium canned fruits under Culinary Vault brand. Check out our products page!"
        ]
    },
    // 🍑 FRUIT COCKTAIL (10)
    {
        intent: "fruit_cocktail",
        patterns: ["fruit cocktail", "cocktail fruit", "mixed fruit", "fruit tin", "fruit can", "cocktail product", "buy fruit cocktail", "tell me about fruit cocktail", "fruit mix", "canned fruit cocktail", "fruit cocktail product", "fruit cocktail details"],
        responses: [
            "Our Culinary Vault Fruit Cocktail is a premium mix of fruits in syrup, perfect for snacks and desserts.",
            "Culinary Vault Fruit Cocktail - A delicious mix of fruits in syrup. Perfect for smoothies, desserts, or snacking!",
            "Our Fruit Cocktail features carefully selected fruits in premium syrup. Visit products page for nutritional info!"
        ]
    },
    // 🍑 PEACHES (10)
    {
        intent: "peaches",
        patterns: ["peaches", "peach halves", "peach slices", "canned peaches", "buy peaches", "peach product", "peach tin", "peach syrup", "peach fruit", "tell me about peaches", "peach details", "peach product info"],
        responses: [
            "Our Peach Halves are fresh, juicy, and perfect for healthy snacks or desserts.",
            "Culinary Vault Peach Halves - Premium quality peaches in syrup. Great for baking, smoothies, or direct consumption!",
            "Our Peach Halves offer vibrant color, natural texture, and delicious taste. Check products page for details!"
        ]
    },
    // 💰 PRICING (10)
    {
        intent: "pricing",
        patterns: ["price", "cost", "how much", "pricing", "what is the price", "how much is it", "rate", "charges", "price list", "cost of product", "product price", "how much does it cost"],
        responses: [
            "Prices are available on our online store. Would you like me to redirect you?",
            "For current pricing, please visit our online store at https://mthwesimarketza.web.app",
            "Our product prices are listed on the online store. Would you like me to take you there?"
        ]
    },
    // 🛒 BUY / ORDER (10)
    {
        intent: "buy",
        patterns: ["buy", "order", "purchase", "shop now", "get product", "place order", "i want to buy", "checkout", "buy now", "order now", "how to order", "where to buy", "can i buy"],
        responses: [
            "Great! Visit our online store here: https://mthwesimarketza.web.app",
            "You can shop directly at our online store - I'll redirect you now!",
            "Let's get you shopping! Visit https://mthwesimarketza.web.app"
        ]
    },
    // 🚚 DELIVERY (5)
    {
        intent: "delivery",
        patterns: ["delivery", "shipping", "do you deliver", "delivery options", "shipping time", "delivery areas", "deliver to", "shipping costs", "delivery fee"],
        responses: [
            "Delivery options are available through our online store platform.",
            "We offer delivery across South Africa. Check our online store for delivery details!",
            "Delivery information is available at checkout on our online store."
        ]
    },
    // 📞 CONTACT (10)
    {
        intent: "contact",
        patterns: ["contact", "call you", "email", "phone number", "reach you", "get in touch", "support", "help contact", "talk to you", "customer care", "contact info", "how to contact", "contact details"],
        responses: [
            "You can contact us at info.mthwesimarket@gmail.com or WhatsApp 0677559644.",
            "Reach us via email at info.mthwesimarket@gmail.com or call/WhatsApp 0677559644.",
            "We'd love to hear from you! Email: info.mthwesimarket@gmail.com | WhatsApp: 0677559644"
        ]
    },
    // 🤝 PARTNERSHIPS (10)
    {
        intent: "partnership",
        patterns: ["partner", "collaboration", "work together", "supplier", "become supplier", "business partner", "join you", "partner with you", "vendor", "supply products", "become a seller", "sell on your platform"],
        responses: [
            "We welcome partnerships! Please contact us via email or WhatsApp to get started.",
            "Interested in partnering with Mthwesi Group? Email us at info.mthwesimarket@gmail.com to discuss opportunities.",
            "We love collaborations! Reach out to us to explore partnership possibilities."
        ]
    },
    // 📍 LOCATION (5)
    {
        intent: "location",
        patterns: ["location", "where are you", "address", "map", "find you", "physical address", "where are you located", "office location"],
        responses: [
            "You can find us via Google Maps on our contact page.",
            "Check our contact page for the map to our location in Cape Town, South Africa.",
            "We're based in Cape Town. Visit the contact page to see our location on Google Maps."
        ]
    },
    // 🌱 HEALTH / BENEFITS (5)
    {
        intent: "health",
        patterns: ["healthy", "nutrition", "benefits", "is it healthy", "good for me", "nutritional info", "health benefits", "is this healthy"],
        responses: [
            "Our fruits are rich in natural flavor and nutrients, perfect for a balanced lifestyle.",
            "Check our Products page for detailed nutritional information on all our products!",
            "Our canned fruits are a healthy choice - natural ingredients with no artificial preservatives."
        ]
    },
    // ⭐ BRANDS (5)
    {
        intent: "brands",
        patterns: ["brands", "your brands", "what brands", "brand info", "mthwesi market", "culinary vault", "tell me about brands", "which brands do you have"],
        responses: [
            "We have two main brands: Mthwesi Market (online marketplace) and Culinary Vault (premium canned foods).",
            "Our brands include Mthwesi Market for shopping and Culinary Vault for premium food products.",
            "Check our Brands page to learn more about Mthwesi Market and Culinary Vault!"
        ]
    },
    // 🔄 REDIRECT (5)
    {
        intent: "redirect",
        patterns: ["go to shop", "open store", "take me to shop", "visit store", "online shop", "go to website", "open website", "take me to website"],
        responses: [
            "Redirecting you now: https://mthwesimarketza.web.app",
            "I'll take you to our online store right away!",
            "Here you go to our shop!"
        ]
    },
    // ❓ HELP (10)
    {
        intent: "help",
        patterns: ["help", "help me", "need help", "can you help", "assistance", "support", "what can you do", "how can you help", "need assistance", "customer support"],
        responses: [
            "I can help you with information about our products, brands, contact details, or direct you to our shop. What would you like to know?",
            "I'm here to help! Ask me about products, brands, contact info, or anything else about Mthwesi Group.",
            "Sure! I can tell you about our products, help you find our store, or connect you with our team."
        ]
    },
    // 🙏 THANK YOU (5)
    {
        intent: "thanks",
        patterns: ["thank you", "thanks", "thx", "thank you so much", "appreciate", "thanks a lot", "many thanks"],
        responses: [
            "You're welcome! Happy to help!",
            "Thank you for choosing Mthwesi Group! Let me know if you need anything else.",
            "You're welcome! Feel free to ask if you have more questions."
        ]
    },
    // ❓ FALLBACK (IMPORTANT)
    {
        intent: "fallback",
        patterns: ["unknown"],
        responses: [
            "I'm not sure I understand. Can you please rephrase or ask about our products or services?",
            "I didn't get that. Try asking about our products, brands, contact details, or shop!",
            "Hmm, I'm not sure what you mean. Ask me about products, shopping, or contact info!"
        ]
    }
];

// Enhanced getBotResponse function using training data
function getSimbotResponse(message) {
    const msg = message.toLowerCase().trim();
    
    // Find matching intent
    for (const category of trainingData) {
        for (const pattern of category.patterns) {
            if (msg.includes(pattern.toLowerCase())) {
                // Return random response from matched intent
                const responses = category.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    
    // Fallback response
    const fallback = trainingData.find(c => c.intent === 'fallback');
    return fallback.responses[Math.floor(Math.random() * fallback.responses.length)];
}

// Export for use in HTML files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trainingData, getSimbotResponse };
}