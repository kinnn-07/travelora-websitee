document.addEventListener('DOMContentLoaded', () => {

    // ===== AUTH SYSTEM =====
    const overlay = document.getElementById('auth-overlay');
    const mainSite = document.getElementById('main-site');

    function showSite(user) {
        if (overlay) {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.4s';
            setTimeout(() => { overlay.style.display = 'none'; }, 400);
        }
        if (mainSite) mainSite.style.display = 'block';

        // Add user name + logout to nav
        const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            // Remove any existing user item first
            const existing = navMenu.querySelector('.nav-user-item');
            if (existing) existing.remove();

            const li = document.createElement('li');
            li.className = 'nav-item nav-user-item';
            li.innerHTML = `
               <span class="nav-user">
                   <span class="avatar">${initials}</span>
                   Hi, ${user.name.split(' ')[0]}
                   &nbsp;·&nbsp;
                   <a href="#" id="logout-btn" style="color:#c62828;font-size:0.85rem;">Logout</a>
               </span>`;
            navMenu.appendChild(li);
        }
    }

    document.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'logout-btn') {
            e.preventDefault();
            localStorage.removeItem('travelora_user');
            location.reload();
        }
    });

    // If already logged in, skip the auth screen
    const storedUser = localStorage.getItem('travelora_user');
    if (storedUser) {
        showSite(JSON.parse(storedUser));
    } else {
        // Attach auth form listeners
        const signupForm = document.getElementById('signup-form');
        const loginForm = document.getElementById('login-form');
        const goToLogin = document.getElementById('go-to-login');
        const goToSignup = document.getElementById('go-to-signup');
        const signupBtn = document.getElementById('signup-submit');
        const loginBtn = document.getElementById('login-submit');
        const signupErr = document.getElementById('signup-error');
        const loginErr = document.getElementById('login-error');

        // Switch to Login
        if (goToLogin) {
            goToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                signupForm.classList.remove('active');
                loginForm.classList.add('active');
                if (loginErr) loginErr.textContent = '';
            });
        }

        // Switch to Sign Up
        if (goToSignup) {
            goToSignup.addEventListener('click', (e) => {
                e.preventDefault();
                loginForm.classList.remove('active');
                signupForm.classList.add('active');
                if (signupErr) signupErr.textContent = '';
            });
        }

        // Sign Up
        if (signupBtn) {
            signupBtn.addEventListener('click', () => {
                const name = document.getElementById('signup-name').value.trim();
                const email = document.getElementById('signup-email').value.trim();
                const password = document.getElementById('signup-password').value;

                if (!name) { signupErr.textContent = 'Please enter your full name.'; return; }
                if (!email.includes('@')) { signupErr.textContent = 'Please enter a valid email.'; return; }
                if (password.length < 6) { signupErr.textContent = 'Password must be at least 6 characters.'; return; }

                signupErr.textContent = '';
                const users = JSON.parse(localStorage.getItem('travelora_users') || '[]');
                if (users.find(u => u.email === email)) {
                    signupErr.textContent = 'An account with this email already exists.';
                    return;
                }

                const user = { name, email, password };
                users.push(user);
                localStorage.setItem('travelora_users', JSON.stringify(users));
                localStorage.setItem('travelora_user', JSON.stringify({ name, email }));
                showSite({ name, email });
            });
        }

        // Log In
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                const email = document.getElementById('login-email').value.trim();
                const password = document.getElementById('login-password').value;

                loginErr.textContent = '';
                const users = JSON.parse(localStorage.getItem('travelora_users') || '[]');
                const user = users.find(u => u.email === email && u.password === password);

                if (!user) {
                    loginErr.textContent = 'Invalid email or password. Please try again.';
                    return;
                }

                localStorage.setItem('travelora_user', JSON.stringify({ name: user.name, email: user.email }));
                showSite({ name: user.name, email: user.email });
            });
        }
    }

    // ===== DESTINATIONS DATA =====
    const destinationsData = {
        greece: {
            name: "Santorini, Greece",
            price: "₹85,000",
            flights: [
                { airline: "Emirates", price: "₹45,000", time: "14h 20m" },
                { airline: "Indigo + Codeshare", price: "₹38,000", time: "18h 10m" },
                { airline: "Air India", price: "₹42,000", time: "16h 05m" }
            ],
            itinerary: [
                "<strong>Day 1:</strong> Arrive in Thira. Private transfer to Oia. Sunset dinner overlooking the caldera.",
                "<strong>Day 2:</strong> Catamaran cruise around the volcano with hot springs swim. Evening wine tasting tour.",
                "<strong>Day 3:</strong> Explore Fira town history. Souvenir shopping and departure transfer."
            ],
            images: [
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&w=400",
                "https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&w=400",
                "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed92?ixlib=rb-4.0.3&w=400"
            ],
            hotels: [
                { name: "Katikies Hotel", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", rating: "5.0" },
                { name: "Mystique", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400", rating: "4.8" }
            ],
            places: [
                { name: "Oia Castle", image: "https://images.unsplash.com/photo-1613395877344-13d4c79e4284?w=400" },
                { name: "Red Beach", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400" }
            ],
            reviews: [
                { user: "Sarah J.", text: "Absolutely magical! The sunset at Oia is worth every penny.", stars: "★★★★★" },
                { user: "Rajesh K.", text: "Great food and people. A bit crowded but beautiful.", stars: "★★★★☆" }
            ]
        },
        spain: {
            name: "Madrid, Spain",
            price: "₹75,000",
            flights: [
                { airline: "Emirates", price: "₹48,000", time: "15h 30m" },
                { airline: "Akasa Air (Conn)", price: "₹40,000", time: "20h 15m" },
                { airline: "Indigo", price: "₹41,500", time: "19h 00m" }
            ],
            itinerary: [
                "<strong>Day 1:</strong> Touch down in Madrid. Tapas crawl in La Latina district.",
                "<strong>Day 2:</strong> Visit Prado Museum. Afternoon stroll in Retiro Park. Flamenco show dinner.",
                "<strong>Day 3:</strong> Royal Palace tour. Shopping in Gran Via. Departure."
            ],
            images: [
                "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=400",
                "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400"
            ],
            hotels: [
                { name: "Hotel Ritz", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400", rating: "5.0" },
                { name: "Urban Hotel", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400", rating: "4.7" }
            ],
            places: [
                { name: "Prado Museum", image: "https://images.unsplash.com/photo-1581337221190-6c5d2e464a7c?w=400" },
                { name: "Retiro Park", image: "https://images.unsplash.com/photo-1580918606018-b27a3c7dc58e?w=400" }
            ],
            reviews: [
                { user: "Maria G.", text: "The culture is vibrant! Tapas are amazing.", stars: "★★★★★" },
                { user: "Tom H.", text: "Lovely architecture, very walkable city.", stars: "★★★★☆" }
            ]
        },
        miami: {
            name: "Miami, USA",
            price: "₹1,10,000",
            flights: [
                { airline: "Emirates", price: "₹85,000", time: "22h 10m" },
                { airline: "Air India", price: "₹78,000", time: "21h 00m" },
                { airline: "Indigo (Connection)", price: "₹75,000", time: "25h 00m" }
            ],
            itinerary: [
                "<strong>Day 1:</strong> Arrival. Check-in at South Beach. Evening walk on Ocean Drive.",
                "<strong>Day 2:</strong> Art Deco District tour. Speedboat ride in Biscayne Bay. Nightlife experience.",
                "<strong>Day 3:</strong> Wynwood Walls graffiti tour. Cuban lunch in Little Havana. Fly out."
            ],
            images: [
                "https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=400",
                "https://images.unsplash.com/photo-1506966953602-c20cc11f75e2?w=400"
            ],
            hotels: [
                { name: "1 Hotel South Beach", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400", rating: "4.9" },
                { name: "Fontainebleau", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", rating: "4.8" }
            ],
            places: [
                { name: "Wynwood Walls", image: "https://images.unsplash.com/photo-1583250529990-2ffba4927b23?w=400" },
                { name: "Ocean Drive", image: "https://images.unsplash.com/photo-1533106497172-2b371db0ba27?w=400" }
            ],
            reviews: [
                { user: "Jessica A.", text: "Party central! Beach is iconic.", stars: "★★★★★" },
                { user: "Ken W.", text: "A bit expensive but totally worth the vibe.", stars: "★★★★☆" }
            ]
        },
        switzerland: {
            name: "Swiss Alps, Switzerland",
            price: "₹1,25,000",
            flights: [
                { airline: "Swiss / Air India", price: "₹55,000", time: "08h 30m" },
                { airline: "Emirates", price: "₹60,000", time: "13h 45m" },
                { airline: "Indigo Codeshare", price: "₹52,000", time: "15h 20m" }
            ],
            itinerary: [
                "<strong>Day 1:</strong> Arrive Zurich. Train to Interlaken. Evening Lake Brienz cruise.",
                "<strong>Day 2:</strong> Jungfraujoch excursion - Top of Europe. Ice Palace tour.",
                "<strong>Day 3:</strong> Lucerne day trip. Chapel Bridge visit. Chocolate tasting and departure."
            ],
            images: [
                "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=400",
                "https://images.unsplash.com/photo-1506509000632-1b6be3e9366e?w=400"
            ],
            hotels: [
                { name: "Victoria Jungfrau", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400", rating: "5.0" },
                { name: "The Cambrian", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", rating: "4.9" }
            ],
            places: [
                { name: "Jungfraujoch", image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c73?w=400" },
                { name: "Lake Lucerne", image: "https://images.unsplash.com/photo-1550586678-f7225f9d7e12?w=400" }
            ],
            reviews: [
                { user: "David B.", text: "Like living in a postcard. Breathtaking.", stars: "★★★★★" },
                { user: "Emma S.", text: "Trains are so punctual. Expensive but magical.", stars: "★★★★★" }
            ]
        }
    };

    // ===== HAMBURGER MENU =====
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    }));

    // ===== TRIP MODAL =====
    const modal = document.getElementById('trip-modal');
    const closeModal = document.querySelector('.close-modal');
    const viewBtns = document.querySelectorAll('.view-deal-btn');

    const mTitle = document.getElementById('modal-title');
    const mPrice = document.getElementById('modal-price');
    const mFlights = document.getElementById('modal-flights');
    const mItinerary = document.getElementById('modal-itinerary');
    const mGallery = document.getElementById('modal-gallery');
    const mHotels = document.getElementById('modal-hotels');
    const mPlaces = document.getElementById('modal-places');
    const mReviews = document.getElementById('modal-reviews');

    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const content = document.getElementById(`tab-${btn.getAttribute('data-tab')}`);
            if (content) content.classList.add('active');
        });
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            alert(`Thank you, ${name}! We will contact you at ${email} soon.`);
            contactForm.reset();
        });
    }

    // ===== INTERSECTION OBSERVER (animations) =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .section-title, .contact-wrapper').forEach(el => observer.observe(el));

    // ===== BOOKING LOGIC =====
    let currentDestination = null;

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const destKey = btn.getAttribute('data-dest');
            const data = destinationsData[destKey];
            if (!data) return;

            currentDestination = data;

            // Reset tabs to Overview
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            if (tabBtns[0]) tabBtns[0].classList.add('active');
            if (tabContents[0]) tabContents[0].classList.add('active');

            // Populate
            mTitle.textContent = data.name;
            mPrice.textContent = `₹${data.price.replace(/[^\d,]/g, '')}`;

            if (mGallery) mGallery.innerHTML = data.images.map(img => `<div class="gallery-item"><img src="${img}" alt="Gallery Image"></div>`).join('');
            if (mFlights) mFlights.innerHTML = data.flights.map(f => `<li><span class="airline-name">${f.airline}</span><span>${f.time} | <strong>${f.price}</strong></span></li>`).join('');
            if (mItinerary) mItinerary.innerHTML = data.itinerary.map(day => `<p>${day}</p>`).join('');
            if (mHotels && data.hotels) mHotels.innerHTML = data.hotels.map(h => `<div class="image-card"><img src="${h.image}" alt="${h.name}"><div class="image-card-info"><h4>${h.name}</h4><p>Rating: ${h.rating} ⭐</p></div></div>`).join('');
            if (mPlaces && data.places) mPlaces.innerHTML = data.places.map(p => `<div class="image-card"><img src="${p.image}" alt="${p.name}"><div class="image-card-info"><h4>${p.name}</h4></div></div>`).join('');
            if (mReviews && data.reviews) mReviews.innerHTML = data.reviews.map(r => `<div class="review-card"><div class="review-header"><span>${r.user}</span><span class="review-stars">${r.stars}</span></div><p>"${r.text}"</p></div>`).join('');

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Book Trip
    const bookBtn = document.getElementById('book-trip-btn');
    if (bookBtn) {
        bookBtn.addEventListener('click', () => {
            if (!currentDestination) return;
            let bookings = JSON.parse(localStorage.getItem('travelora_bookings')) || [];
            bookings.push({
                id: Date.now(),
                name: currentDestination.name,
                price: currentDestination.price,
                date: new Date().toLocaleDateString()
            });
            localStorage.setItem('travelora_bookings', JSON.stringify(bookings));
            alert(`Success! Your trip to ${currentDestination.name} has been confirmed. View it in 'My Trips'.`);
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // ===== MY TRIPS =====
    const myTripsBtn = document.getElementById('my-trips-btn');
    const myTripsModal = document.getElementById('my-trips-modal');
    const closeMyTrips = document.querySelector('.close-my-trips');
    const myTripsList = document.getElementById('my-trips-list');

    function renderMyTrips() {
        const bookings = JSON.parse(localStorage.getItem('travelora_bookings')) || [];
        if (bookings.length === 0) {
            myTripsList.innerHTML = '<div class="no-bookings">No trips booked yet. Start exploring!</div>';
            return;
        }
        myTripsList.innerHTML = bookings.map(booking => `
            <div class="booking-card">
                <div class="booking-info">
                    <h4>${booking.name}</h4>
                    <p>Booked on: ${booking.date}</p>
                    <span class="status-badge">Confirmed</span>
                </div>
                <div class="booking-actions">
                    <button class="cancel-btn" onclick="cancelBooking(${booking.id})">Cancel</button>
                </div>
            </div>
        `).join('');
    }

    window.cancelBooking = (id) => {
        if (confirm('Are you sure you want to cancel this trip?')) {
            let bookings = JSON.parse(localStorage.getItem('travelora_bookings')) || [];
            bookings = bookings.filter(b => b.id !== id);
            localStorage.setItem('travelora_bookings', JSON.stringify(bookings));
            renderMyTrips();
        }
    };

    if (myTripsBtn && myTripsModal) {
        myTripsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            renderMyTrips();
            myTripsModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

        if (closeMyTrips) {
            closeMyTrips.addEventListener('click', () => {
                myTripsModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (e.target === myTripsModal) {
                myTripsModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

});
