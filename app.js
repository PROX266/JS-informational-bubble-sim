let userProfile = {
    tech: 10,
    games: 10,
    science: 10
};

const feedContainer = document.getElementById('news-feed');
const statsContainer = document.getElementById('profile-stats');
const statusText = document.getElementById('bubble-status');

function init() {
    updateUI();
    generateFeed();

    document.getElementById('btn-refresh').addEventListener('click', generateFeed);
    document.getElementById('btn-burst').addEventListener('click', burstBubble);
}

function getRecommendationCategory() {
    let totalWeight = Object.values(userProfile).reduce((a, b) => a + b, 0);
    let randomNum = Math.random() * totalWeight;
    let weightSum = 0;

    for (let category in userProfile) {
        weightSum += userProfile[category];
        if (randomNum <= weightSum) {
            return category;
        }
    }
}

function generateFeed() {
    feedContainer.innerHTML = '';
    
    checkBubbleStatus();

    for (let i = 0; i < 5; i++) {
        const targetCategory = getRecommendationCategory();
        
        const availableNews = newsDatabase.filter(news => news.category === targetCategory);
        const randomNews = availableNews[Math.floor(Math.random() * availableNews.length)];
        
        renderNewsCard(randomNews);
    }
}

function renderNewsCard(news) {
    const card = document.createElement('article');
    card.className = 'news-card';
    card.setAttribute('data-category', news.category);
    
    card.innerHTML = `
        <span style="font-size: 0.7em; text-transform: uppercase; color: gray;">${news.category} (Уровень: ${news.level})</span>
        <h4>${news.title}</h4>
        <p>${news.text}</p>
        <button class="like-btn" onclick="handleLike('${news.category}', this)">❤️ Лайк</button>
    `;
    
    feedContainer.appendChild(card);
}

function handleLike(category, btnElement) {
    if (btnElement.classList.contains('liked')) return;
    
    btnElement.classList.add('liked');
    btnElement.innerText = '❤️ Лайкнуто';

    userProfile[category] += 5;
    
    for (let cat in userProfile) {
        if (cat !== category && userProfile[cat] > 1) {
            userProfile[cat] -= 1;
        }
    }
    
    updateUI();
}

function burstBubble() {
    for (let category in userProfile) {
        userProfile[category] = 10;
    }
    updateUI();
    generateFeed();
    alert("Алгоритм сброшен. Вы снова видите разнообразный контент!");
}

function updateUI() {
    statsContainer.innerHTML = '';
    let totalWeight = Object.values(userProfile).reduce((a, b) => a + b, 0);

    for (let category in userProfile) {
        let percentage = ((userProfile[category] / totalWeight) * 100).toFixed(1);
        statsContainer.innerHTML += `<li>${category}: ${userProfile[category]} (${percentage}%)</li>`;
    }
}

function checkBubbleStatus() {
    let totalWeight = Object.values(userProfile).reduce((a, b) => a + b, 0);
    let isBubble = false;

    for (let category in userProfile) {
        if (userProfile[category] / totalWeight > 0.6) {
            statusText.innerText = `В пузыре: ${category}`;
            statusText.style.color = "red";
            isBubble = true;
            break;
        }
    }

    if (!isBubble) {
        statusText.innerText = "Широкий кругозор";
        statusText.style.color = "green";
    }
}

window.onload = init;