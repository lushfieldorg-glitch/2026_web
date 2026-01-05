// ============================================================================
// EVENTS DATA MANAGEMENT
// ============================================================================

/**
 * Load events from JSON file and render them on the page
 */
async function loadEvents() {
  try {
    const response = await fetch('./events.json');
    const data = await response.json();
    renderEvents(data.events);
  } catch (error) {
    console.error('Error loading events:', error);
    console.log('Falling back to HTML events');
  }
}

/**
 * Render events from data
 * @param {Array} events - Array of event objects
 */
function renderEvents(events) {
  const eventsGrid = document.querySelector('.events-grid');
  
  if (!eventsGrid) {
    console.error('Events grid container not found');
    return;
  }
  
  // Clear existing content
  eventsGrid.innerHTML = '';
  
  // Render each event
  events.forEach((event, index) => {
    const eventCard = createEventCard(event, index);
    eventsGrid.appendChild(eventCard);
  });
  
  // Re-attach event listeners after rendering
  attachEventCardListeners();
}

/**
 * Create an event card element
 * @param {Object} event - Event object
 * @param {Number} index - Index of event
 * @returns {Element} Event card element
 */
function createEventCard(event, index) {
  const card = document.createElement('a');
  card.style.textDecoration = 'none';
  card.style.color = 'inherit';
  card.href = `event-detail.html?id=${event.id}`;  
  card.className = 'event-card';
  card.dataset.eventId = event.id;
  
  card.innerHTML = `
    <div class="event-card__image event-card__image--${index + 1}" style="background-image: ${event.image}"></div>
    <h3 class="event-card__title">${event.title}</h3>
    <div class="event-card__meta">
      <svg class="event-card__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
      <span>${event.date}</span>
    </div>
    <div class="event-card__meta">
      <svg class="event-card__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
      <span>${event.location}</span>
    </div>
    <p class="event-card__description">${event.description}</p>
  `;
  
  return card;
}

/**
 * Attach click listeners to event cards
 */
function attachEventCardListeners() {
  const eventCards = document.querySelectorAll('.event-card');
  
  eventCards.forEach(card => {
    card.addEventListener('click', () => {
      // Remove active class from all cards
      eventCards.forEach(c => c.classList.remove('event-card--active'));
      // Add active class to clicked card
      card.classList.add('event-card--active');
    });
  });
}

// ============================================================================
// TEAM DATA MANAGEMENT
// ============================================================================

/**
 * Load team data from JSON file
 */
async function loadTeamData() {
  try {
    const response = await fetch('./team.json');
    return await response.json();
  } catch (error) {
    console.error('Error loading team data:', error);
    return null;
  }
}

/**
 * Render team members
 * @param {Array} team - Array of team member objects
 */
function renderTeam(team) {
  const teamGrid = document.querySelector('.team-grid');
  
  if (!teamGrid) {
    console.error('Team grid container not found');
    return;
  }
  
  teamGrid.innerHTML = '';
  
  team.forEach(member => {
    const memberCard = createTeamCard(member);
    teamGrid.appendChild(memberCard);
  });
}

/**
 * Create a team member card
 * @param {Object} member - Team member object
 * @returns {Element} Team member card element
 */
function createTeamCard(member) {
  const card = document.createElement('div');
  card.className = 'team-card';
  card.dataset.memberId = member.id;
  
  card.innerHTML = `
    <div class="team-card__image-wrapper">
      <img src="${member.image}" alt="${member.name}" class="team-card__image">
    </div>
    <div class="team-card__content">
      <h3 class="team-card__name">${member.name}</h3>
      <div class="team-card__role">${member.role}</div>
      <p class="team-card__bio">${member.bio}</p>
    </div>
  `;
  
  return card;
}

/**
 * Render mission/values section
 * @param {Object} mission - Mission object containing values
 */
function renderMission(mission) {
  const valuesContainer = document.querySelector('.mission-values');
  
  if (!valuesContainer) {
    console.error('Mission values container not found');
    return;
  }
  
  valuesContainer.innerHTML = '';
  
  mission.values.forEach(value => {
    const valueCard = document.createElement('div');
    valueCard.className = 'value-card';
    
    valueCard.innerHTML = `
      <h4 class="value-card__title">${value.title}</h4>
      <p class="value-card__description">${value.description}</p>
    `;
    
    valuesContainer.appendChild(valueCard);
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize page based on current page
 */
document.addEventListener('DOMContentLoaded', async () => {
  // Load events on home page
  if (document.querySelector('.events-grid')) {
    loadEvents();
  }
  
  // Load team data on about page
  if (document.querySelector('.team-grid') || document.querySelector('.mission-values')) {
    const teamData = await loadTeamData();
    
    if (teamData) {
      if (document.querySelector('.mission-values')) {
        renderMission(teamData.mission);
      }
      
      if (document.querySelector('.team-grid')) {
        renderTeam(teamData.team);
      }
      
      // Update mission description if exists
      const missionDescElement = document.querySelector('.mission__description');
      if (missionDescElement && teamData.mission) {
        missionDescElement.textContent = teamData.mission.description;
      }
      
      const missionVisionElement = document.querySelector('.mission__vision');
      if (missionVisionElement && teamData.mission) {
        missionVisionElement.textContent = teamData.mission.vision;
      }
    }
  }
  
  // Header scroll behavior (already in main_script.js)
  // This ensures it still works
});

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Add a new event (for future use)
 * @param {Object} newEvent - New event object
 */
function addEvent(newEvent) {
  console.log('Add event function - update events.json manually');
  console.log('New event:', newEvent);
}

/**
 * Update an event (for future use)
 * @param {Number} eventId - ID of event to update
 * @param {Object} updates - Updates to apply
 */
function updateEvent(eventId, updates) {
  console.log('Update event function - update events.json manually');
  console.log('Event ID:', eventId);
  console.log('Updates:', updates);
}

/**
 * Delete an event (for future use)
 * @param {Number} eventId - ID of event to delete
 */
function deleteEvent(eventId) {
  console.log('Delete event function - update events.json manually');
  console.log('Event ID:', eventId);
}

// ============================================================================
// EXPORT FOR USE IN MODULES
// ============================================================================

// Note: To use these in other files, ensure they have access to window.* functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadEvents,
    renderEvents,
    loadTeamData,
    renderTeam,
    renderMission
  };
}