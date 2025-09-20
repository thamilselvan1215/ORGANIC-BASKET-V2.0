// Fixed FarmDirect Application - Registration and Navigation Issues Resolved
class FarmDirectApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'dashboard';
        this.currentLanguage = 'en';
        this.cart = [];
        this.map = null;
        this.selectedPaymentMethod = null;
        this.chatbotExpanded = true;

        // Initialize database first
        this.initDatabase();

        // Check for existing session
        this.checkSession();

        // Initialize app after DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Initializing FarmDirect App...');

        // Setup all event listeners
        this.setupEventListeners();

        // Load translations
        this.loadTranslations();

        // Show appropriate interface
        if (this.currentUser) {
            console.log('User found, showing main app');
            this.showMainApp();
        } else {
            console.log('No user found, showing landing page');
            this.showLandingPage();
        }
    }

    // Database Management
    initDatabase() {
        console.log('Initializing database...');

        // Initialize sample users if not exists
        if (!localStorage.getItem('farmdirect_users')) {
            const sampleUsers = [
                {
                    id: 1,
                    email: "ravi.farmer@email.com",
                    password: "password123",
                    role: "farmer",
                    name: "Ravi Kumar",
                    phone: "+91 98765 43210",
                    address: "Farm Road, Coimbatore",
                    location: {lat: 11.0168, lng: 76.9558},
                    speciality: "Organic Vegetables",
                    experience: "10 years",
                    certification: "Organic Certified",
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    email: "priya.customer@email.com",
                    password: "password123",
                    role: "customer",
                    name: "Priya Sharma",
                    phone: "+91 98765 43211",
                    address: "Anna Nagar, Chennai",
                    location: {lat: 13.0827, lng: 80.2707},
                    created_at: new Date().toISOString()
                },
                {
                    id: 3,
                    email: "storage.owner@email.com",
                    password: "password123",
                    role: "storage_owner",
                    name: "Rajesh Storage Solutions",
                    phone: "+91 99999 88888",
                    address: "Industrial Area, Chennai",
                    location: {lat: 13.1000, lng: 80.2500},
                    created_at: new Date().toISOString()
                },
                {
                    id: 4,
                    email: "retailer@email.com",
                    password: "password123",
                    role: "retailer",
                    name: "Metro Wholesale",
                    phone: "+91 77777 66666",
                    address: "Commercial Street, Bangalore",
                    location: {lat: 12.9716, lng: 77.5946},
                    created_at: new Date().toISOString()
                }
            ];

            localStorage.setItem('farmdirect_users', JSON.stringify(sampleUsers));
            console.log('Sample users created');
        }

        // Initialize other data
        this.initializeProducts();
        this.initializeStorageListings();
        this.initializeOrders();
    }

    initializeProducts() {
        if (!localStorage.getItem('farmdirect_products')) {
            const sampleProducts = [
                {
                    id: 1,
                    farmer_id: 1,
                    name: "Fresh Tomatoes",
                    name_ta: "புதிய தக்காளி",
                    category: "vegetables",
                    price: 40,
                    quantity: 100,
                    unit: "kg",
                    description: "Fresh, organic tomatoes grown without pesticides",
                    description_ta: "பூச்சிக்கொல்லி இல்லாமல் வளர்க்கப்பட்ட புதிய, இயற்கை தக்காளி",
                    images: ["https://images.unsplash.com/photo-1546470427-e9460d2d9c56?w=400&h=300&fit=crop"],
                    location: {lat: 11.0168, lng: 76.9558},
                    status: "available",
                    benefits: "Rich in Vitamin C and Lycopene",
                    harvest_date: "2024-09-15",
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    farmer_id: 1,
                    name: "Basmati Rice",
                    name_ta: "பாஸ்மதி அரிசி",
                    category: "grains",
                    price: 120,
                    quantity: 50,
                    unit: "kg",
                    description: "Premium quality basmati rice",
                    description_ta: "உயர்ந்த தரமான பாஸ்மதி அரிசி",
                    images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop"],
                    location: {lat: 11.0168, lng: 76.9558},
                    status: "available",
                    benefits: "Low glycemic index, rich in fiber",
                    created_at: new Date().toISOString()
                },
                {
                    id: 3,
                    farmer_id: 1,
                    name: "Fresh Carrots",
                    name_ta: "புதிய கேரட்",
                    category: "vegetables",
                    price: 35,
                    quantity: 80,
                    unit: "kg",
                    description: "Sweet and crunchy organic carrots",
                    description_ta: "இனிப்பான மற்றும் மொறுமொறுப்பான இயற்கை கேரட்",
                    images: ["https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop"],
                    location: {lat: 11.0168, lng: 76.9558},
                    status: "available",
                    benefits: "High in Vitamin A and antioxidants",
                    created_at: new Date().toISOString()
                },
                {
                    id: 4,
                    farmer_id: 1,
                    name: "Fresh Mangoes",
                    name_ta: "புதிய மாம்பழம்",
                    category: "fruits",
                    price: 80,
                    quantity: 60,
                    unit: "kg",
                    description: "Sweet and juicy mangoes from Tamil Nadu",
                    description_ta: "தமிழ்நாட்டிலிருந்து இனிப்பான மற்றும் சுவையான மாம்பழம்",
                    images: ["https://images.unsplash.com/photo-1553279826-f033742a2a50?w=400&h=300&fit=crop"],
                    location: {lat: 11.0168, lng: 76.9558},
                    status: "seasonal",
                    benefits: "Rich in Vitamin C, A and fiber",
                    created_at: new Date().toISOString()
                },
                {
                    id: 5,
                    farmer_id: 1,
                    name: "Fresh Milk",
                    name_ta: "புதிய பால்",
                    category: "dairy",
                    price: 45,
                    quantity: 30,
                    unit: "litre",
                    description: "Pure cow milk from grass-fed cows",
                    description_ta: "புல் உண்ணும் மாடுகளிடமிருந்து தூய பசும்பால்",
                    images: ["https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop"],
                    location: {lat: 11.0168, lng: 76.9558},
                    status: "available",
                    benefits: "High in protein and calcium",
                    created_at: new Date().toISOString()
                }
            ];

            localStorage.setItem('farmdirect_products', JSON.stringify(sampleProducts));
        }
    }

    initializeStorageListings() {
        if (!localStorage.getItem('farmdirect_storage_listings')) {
            const sampleListings = [
                {
                    id: 1,
                    owner_id: 3,
                    title: "Climate Controlled Warehouse",
                    title_ta: "வெப்பநிலை கட்டுப்பாட்டு கிடங்கு",
                    description: "Modern storage facility with temperature and humidity control",
                    location: {lat: 13.0827, lng: 80.2707},
                    area: 500,
                    price: 5000,
                    unit: "monthly",
                    features: ["Climate Control", "24/7 Security", "Easy Access", "Loading Dock"],
                    availability: "available",
                    contact: "+91 99999 88888",
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    owner_id: 3,
                    title: "Cold Storage Facility",
                    title_ta: "குளிர்பதன சேமிப்பு வசதி",
                    description: "Refrigerated storage for fresh produce",
                    location: {lat: 11.0500, lng: 76.9000},
                    area: 1000,
                    price: 8000,
                    unit: "monthly",
                    features: ["Refrigeration", "Pest Control", "Loading Dock", "Quality Monitoring"],
                    availability: "available",
                    contact: "+91 88888 77777",
                    created_at: new Date().toISOString()
                }
            ];

            localStorage.setItem('farmdirect_storage_listings', JSON.stringify(sampleListings));
        }
    }

    initializeOrders() {
        if (!localStorage.getItem('farmdirect_orders')) {
            localStorage.setItem('farmdirect_orders', JSON.stringify([]));
        }
    }

    // Database Operations
    getUsers() {
        return JSON.parse(localStorage.getItem('farmdirect_users') || '[]');
    }

    saveUsers(users) {
        localStorage.setItem('farmdirect_users', JSON.stringify(users));
    }

    getProducts() {
        return JSON.parse(localStorage.getItem('farmdirect_products') || '[]');
    }

    saveProducts(products) {
        localStorage.setItem('farmdirect_products', JSON.stringify(products));
    }

    getStorageListings() {
        return JSON.parse(localStorage.getItem('farmdirect_storage_listings') || '[]');
    }

    saveStorageListings(listings) {
        localStorage.setItem('farmdirect_storage_listings', JSON.stringify(listings));
    }

    getOrders() {
        return JSON.parse(localStorage.getItem('farmdirect_orders') || '[]');
    }

    saveOrders(orders) {
        localStorage.setItem('farmdirect_orders', JSON.stringify(orders));
    }

    // Session Management
    checkSession() {
        const session = localStorage.getItem('farmdirect_current_session');
        if (session) {
            try {
                this.currentUser = JSON.parse(session);
                this.loadCart();
                console.log('Session found:', this.currentUser);
            } catch (error) {
                console.error('Invalid session data:', error);
                localStorage.removeItem('farmdirect_current_session');
            }
        }
    }

    createSession(user) {
        this.currentUser = user;
        localStorage.setItem('farmdirect_current_session', JSON.stringify(user));
        this.loadCart();
        console.log('Session created for:', user.name);
    }

    destroySession() {
        this.currentUser = null;
        localStorage.removeItem('farmdirect_current_session');
        this.cart = [];
        this.saveCart();
        console.log('Session destroyed');
    }

    // Authentication
    login(email, password) {
        console.log('Attempting login for:', email);
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            console.log('Login successful for:', user.name);
            this.createSession(user);
            this.showMainApp();
            this.showNotification('Login successful!', 'success');
            return true;
        } else {
            console.log('Login failed for:', email);
            this.showNotification('Invalid email or password', 'error');
            return false;
        }
    }

    register(userData) {
        console.log('Attempting registration for:', userData.email);
        const users = this.getUsers();

        // Check if email already exists
        if (users.find(u => u.email === userData.email)) {
            console.log('Registration failed - email exists:', userData.email);
            this.showNotification('Email already exists', 'error');
            return false;
        }

        // Create new user with proper location
        const newUser = {
            id: Date.now(),
            ...userData,
            location: this.generateRandomLocation(), // Generate a random location for demo
            created_at: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);

        console.log('Registration successful for:', newUser.name);
        this.createSession(newUser);
        this.showMainApp();
        this.showNotification(`Welcome to FarmDirect, ${newUser.name}!`, 'success');
        return true;
    }

    generateRandomLocation() {
        // Generate random locations within Tamil Nadu bounds for demo
        const tamilNaduBounds = {
            minLat: 8.0,
            maxLat: 13.5,
            minLng: 77.0,
            maxLng: 80.3
        };

        return {
            lat: Math.random() * (tamilNaduBounds.maxLat - tamilNaduBounds.minLat) + tamilNaduBounds.minLat,
            lng: Math.random() * (tamilNaduBounds.maxLng - tamilNaduBounds.minLng) + tamilNaduBounds.minLng
        };
    }

    logout() {
        console.log('Logging out user');
        this.destroySession();
        this.showLandingPage();
        this.showNotification('Logged out successfully', 'success');
    }

    // UI Management
    showLandingPage() {
        console.log('Showing landing page');
        const landingPage = document.getElementById('landingPage');
        const mainApp = document.getElementById('mainApp');

        if (landingPage && mainApp) {
            landingPage.classList.remove('hidden');
            mainApp.classList.add('hidden');
        }
    }

    showMainApp() {
        console.log('Showing main app for:', this.currentUser?.name);
        const landingPage = document.getElementById('landingPage');
        const mainApp = document.getElementById('mainApp');

        if (landingPage && mainApp && this.currentUser) {
            landingPage.classList.add('hidden');
            mainApp.classList.remove('hidden');

            // Update user name
            const userName = document.getElementById('userName');
            if (userName) {
                userName.textContent = this.currentUser.name;
            }

            // Load all app content
            this.loadDashboard();
            this.loadProducts();
            this.loadStorageListings();
            this.loadOrders();
            this.updateCartCount();

            // Initialize map with delay
            setTimeout(() => this.initializeMap(), 500);
        }
    }

    // Event Listeners Setup
    setupEventListeners() {
        console.log('Setting up event listeners...');

        // Auth tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = tab.dataset.tab;
                this.switchAuthTab(tabName);
            });
        });

        // Demo account buttons
        document.querySelectorAll('.btn-demo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const role = btn.dataset.role;
                this.loginDemo(role);
            });
        });

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Login form submitted');
                const email = document.getElementById('loginEmail')?.value;
                const password = document.getElementById('loginPassword')?.value;

                if (email && password) {
                    this.login(email, password);
                } else {
                    this.showNotification('Please fill in all fields', 'warning');
                }
            });
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Register form submitted');

                const userData = {
                    role: document.getElementById('registerRole')?.value,
                    name: document.getElementById('registerName')?.value,
                    email: document.getElementById('registerEmail')?.value,
                    phone: document.getElementById('registerPhone')?.value,
                    address: document.getElementById('registerAddress')?.value,
                    password: document.getElementById('registerPassword')?.value
                };

                // Validate required fields
                if (!userData.role || !userData.name || !userData.email || 
                    !userData.phone || !userData.address || !userData.password) {
                    this.showNotification('Please fill in all required fields', 'warning');
                    return;
                }

                // Validate email format
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(userData.email)) {
                    this.showNotification('Please enter a valid email address', 'warning');
                    return;
                }

                // Validate password length
                if (userData.password.length < 6) {
                    this.showNotification('Password must be at least 6 characters long', 'warning');
                    return;
                }

                this.register(userData);
            });
        }

        // Navigation links
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-link') || e.target.closest('.nav-link')) {
                e.preventDefault();
                const link = e.target.classList.contains('nav-link') ? e.target : e.target.closest('.nav-link');
                const page = link.dataset.page;
                if (page) {
                    this.navigateToPage(page);
                }
            }
        });

        // User menu
        const userMenuBtn = document.getElementById('userMenuBtn');
        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const dropdown = document.getElementById('userMenuDropdown');
                if (dropdown) {
                    dropdown.classList.toggle('show');
                }
            });
        }

        // Logout button
        document.addEventListener('click', (e) => {
            if (e.target.id === 'logoutBtn' || e.target.closest('#logoutBtn')) {
                e.preventDefault();
                this.logout();
            }
        });

        // Cart icon
        const cartIcon = document.getElementById('cartIcon');
        if (cartIcon) {
            cartIcon.addEventListener('click', () => {
                this.showModal('cartModal');
                this.loadCartModal();
            });
        }

        // Product search
        const productSearch = document.getElementById('productSearch');
        if (productSearch) {
            productSearch.addEventListener('input', (e) => {
                this.filterProducts(e.target.value);
            });
        }

        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filterProductsByCategory(e.target.value);
            });
        }

        // Add product form
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addProduct();
            });
        }

        // Add storage form
        const addStorageForm = document.getElementById('addStorageForm');
        if (addStorageForm) {
            addStorageForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addStorageListing();
            });
        }

        // Modal close buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('close') || e.target.dataset.modal) {
                const modal = e.target.closest('.modal') || document.getElementById(e.target.dataset.modal);
                if (modal) {
                    modal.style.display = 'none';
                }
            }
        });

        // Global click handler for various actions
        document.addEventListener('click', (e) => {
            this.handleGlobalClick(e);
        });

        // Window click handler for modals and dropdowns
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
            if (!e.target.closest('.user-menu')) {
                const dropdown = document.getElementById('userMenuDropdown');
                if (dropdown) {
                    dropdown.classList.remove('show');
                }
            }
        });

        // Chatbot functionality
        this.setupChatbot();

        console.log('Event listeners setup complete');
    }

    setupChatbot() {
        // Chatbot toggle
        const chatbotToggle = document.getElementById('chatbotToggle');
        if (chatbotToggle) {
            chatbotToggle.addEventListener('click', () => {
                this.toggleChatbot();
            });
        }

        // Chat send button
        const sendChatBtn = document.getElementById('sendChatBtn');
        if (sendChatBtn) {
            sendChatBtn.addEventListener('click', () => {
                this.sendChatMessage();
            });
        }

        // Chat input enter key
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }

        // Voice chat button
        const voiceChatBtn = document.getElementById('voiceChatBtn');
        if (voiceChatBtn) {
            voiceChatBtn.addEventListener('click', () => {
                this.startVoiceChat();
            });
        }
    }

    handleGlobalClick(e) {
        const target = e.target;

        // Add product button
        if (target.id === 'addProductBtn' || target.textContent.includes('Add Product')) {
            e.preventDefault();
            this.showModal('addProductModal');
        }

        // Add storage button
        if (target.id === 'addStorageBtn' || target.textContent.includes('List Storage')) {
            e.preventDefault();
            this.showModal('addStorageModal');
        }

        // Cart quantity controls
        if (target.classList.contains('quantity-btn')) {
            e.preventDefault();
            const productId = target.onclick ? target.onclick.toString().match(/\d+/)?.[0] : null;
            if (productId) {
                if (target.textContent === '+') {
                    this.increaseQuantity(parseInt(productId));
                } else if (target.textContent === '-') {
                    this.decreaseQuantity(parseInt(productId));
                }
            }
        }

        // Add to cart buttons
        if (target.classList.contains('btn-primary') && target.textContent.includes('Add to Cart')) {
            e.preventDefault();
            const productCard = target.closest('.product-card');
            if (productCard) {
                const productId = parseInt(productCard.dataset.productId);
                this.addToCart(productId);
            }
        }

        // Locate button
        if (target.id === 'locateBtn') {
            e.preventDefault();
            this.locateUser();
        }

        // Checkout button
        if (target.id === 'checkoutBtn') {
            e.preventDefault();
            this.checkout();
        }
    }

    switchAuthTab(tabName) {
        // Remove active class from all tabs and forms
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });

        // Add active class to selected tab and form
        const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
        const selectedForm = document.getElementById(`${tabName}FormContainer`);

        if (selectedTab) selectedTab.classList.add('active');
        if (selectedForm) selectedForm.classList.add('active');
    }

    loginDemo(role) {
        const demoAccounts = {
            farmer: "ravi.farmer@email.com",
            customer: "priya.customer@email.com",
            retailer: "retailer@email.com",
            storage_owner: "storage.owner@email.com"
        };

        const email = demoAccounts[role];
        if (email) {
            const emailInput = document.getElementById('loginEmail');
            const passwordInput = document.getElementById('loginPassword');

            if (emailInput && passwordInput) {
                emailInput.value = email;
                passwordInput.value = "password123";
            }

            this.login(email, "password123");
        }
    }

    navigateToPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Show page
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        const activePage = document.getElementById(`${page}Page`);
        if (activePage) {
            activePage.classList.add('active');
        }

        this.currentPage = page;

        // Load page-specific content
        if (page === 'map') {
            setTimeout(() => this.initializeMap(), 100);
        }
    }

    // Dashboard Management
    loadDashboard() {
        if (!this.currentUser) return;

        const welcomeEl = document.getElementById('dashboardWelcome');
        const quickActionsEl = document.getElementById('quickActions');
        const dashboardGridEl = document.getElementById('dashboardGrid');

        if (welcomeEl) {
            welcomeEl.textContent = `Welcome, ${this.currentUser.name}!`;
        }

        // Role-based quick actions
        const quickActions = this.getRoleBasedActions();
        if (quickActionsEl) {
            quickActionsEl.innerHTML = quickActions.map(action => 
                `<button class="btn-primary" onclick="app.${action.action}()">
                    <i class="${action.icon}"></i> ${action.label}
                </button>`
            ).join('');
        }

        // Dashboard widgets
        const widgets = this.getRoleBasedWidgets();
        if (dashboardGridEl) {
            dashboardGridEl.innerHTML = widgets.map(widget => 
                `<div class="dashboard-widget">
                    <div class="widget-header">
                        <h3 class="widget-title">${widget.title}</h3>
                        <i class="widget-icon ${widget.icon}"></i>
                    </div>
                    <div class="widget-content">${widget.content}</div>
                    <div class="widget-description">${widget.description}</div>
                </div>`
            ).join('');
        }
    }

    getRoleBasedActions() {
        const actions = {
            farmer: [
                {label: 'Add Product', icon: 'fas fa-plus', action: 'showAddProductModal'},
                {label: 'Find Storage', icon: 'fas fa-warehouse', action: 'navigateToStorage'},
                {label: 'View Orders', icon: 'fas fa-truck', action: 'navigateToOrders'}
            ],
            customer: [
                {label: 'Browse Products', icon: 'fas fa-shopping-basket', action: 'navigateToProducts'},
                {label: 'View Cart', icon: 'fas fa-shopping-cart', action: 'showCart'},
                {label: 'Find Farmers', icon: 'fas fa-map', action: 'navigateToMap'}
            ],
            retailer: [
                {label: 'Browse Products', icon: 'fas fa-shopping-basket', action: 'navigateToProducts'},
                {label: 'Bulk Orders', icon: 'fas fa-truck', action: 'navigateToOrders'},
                {label: 'Find Suppliers', icon: 'fas fa-map', action: 'navigateToMap'}
            ],
            storage_owner: [
                {label: 'List Storage', icon: 'fas fa-plus', action: 'showAddStorageModal'},
                {label: 'Manage Listings', icon: 'fas fa-warehouse', action: 'navigateToStorage'},
                {label: 'View Bookings', icon: 'fas fa-calendar', action: 'navigateToOrders'}
            ]
        };

        return actions[this.currentUser.role] || actions.customer;
    }

    getRoleBasedWidgets() {
        const products = this.getProducts();
        const orders = this.getOrders();
        const storageListings = this.getStorageListings();

        const widgets = {
            farmer: [
                {
                    title: 'My Products',
                    icon: 'fas fa-shopping-basket',
                    content: products.filter(p => p.farmer_id === this.currentUser.id).length,
                    description: 'Products listed in marketplace'
                },
                {
                    title: 'Total Orders',
                    icon: 'fas fa-truck',
                    content: orders.filter(o => o.farmer_id === this.currentUser.id).length,
                    description: 'Orders received this month'
                },
                {
                    title: 'Revenue',
                    icon: 'fas fa-money-bill',
                    content: '₹' + orders.filter(o => o.farmer_id === this.currentUser.id)
                        .reduce((sum, o) => sum + o.total, 0).toLocaleString(),
                    description: 'Total earnings this month'
                }
            ],
            customer: [
                {
                    title: 'Cart Items',
                    icon: 'fas fa-shopping-cart',
                    content: this.cart.length,
                    description: 'Items in your shopping cart'
                },
                {
                    title: 'My Orders',
                    icon: 'fas fa-truck',
                    content: orders.filter(o => o.customer_id === this.currentUser.id).length,
                    description: 'Orders placed this month'
                },
                {
                    title: 'Saved Money',
                    icon: 'fas fa-piggy-bank',
                    content: '₹' + Math.floor(Math.random() * 5000),
                    description: 'Saved by buying direct from farmers'
                }
            ],
            retailer: [
                {
                    title: 'Active Orders',
                    icon: 'fas fa-truck',
                    content: orders.filter(o => o.customer_id === this.currentUser.id && o.status !== 'delivered').length,
                    description: 'Orders in progress'
                },
                {
                    title: 'Total Suppliers',
                    icon: 'fas fa-users',
                    content: new Set(products.map(p => p.farmer_id)).size,
                    description: 'Connected farmers'
                },
                {
                    title: 'Monthly Volume',
                    icon: 'fas fa-chart-line',
                    content: '₹' + (Math.floor(Math.random() * 50000) + 10000).toLocaleString(),
                    description: 'Business volume this month'
                }
            ],
            storage_owner: [
                {
                    title: 'My Listings',
                    icon: 'fas fa-warehouse',
                    content: storageListings.filter(s => s.owner_id === this.currentUser.id).length,
                    description: 'Storage spaces listed'
                },
                {
                    title: 'Active Bookings',
                    icon: 'fas fa-calendar',
                    content: Math.floor(Math.random() * 10),
                    description: 'Current reservations'
                },
                {
                    title: 'Monthly Income',
                    icon: 'fas fa-money-bill',
                    content: '₹' + (Math.floor(Math.random() * 20000) + 5000).toLocaleString(),
                    description: 'Rental income this month'
                }
            ]
        };

        return widgets[this.currentUser.role] || widgets.customer;
    }

    // Product Management
    loadProducts() {
        const products = this.getProducts();
        const productsGrid = document.getElementById('productsGrid');

        if (!productsGrid) return;

        productsGrid.innerHTML = products.map(product => {
            const farmer = this.getUsers().find(u => u.id === product.farmer_id);
            return `
                <div class="product-card" data-product-id="${product.id}">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image" 
                         onerror="this.src='https://via.placeholder.com/400x300?text=Product+Image'">
                    <div class="product-status status-${product.status}">
                        ${product.status.replace('_', ' ')}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${this.getTranslatedText(product, 'name')}</h3>
                        <p class="product-farmer">By: ${farmer ? farmer.name : 'Unknown'}</p>
                        <p class="product-location">📍 ${farmer ? farmer.address : 'Unknown'}</p>
                        <div class="product-price">₹${product.price}/${product.unit}</div>
                        <p class="product-description">${this.getTranslatedText(product, 'description')}</p>
                        ${product.benefits ? `<p class="product-benefits">💡 ${product.benefits}</p>` : ''}
                        <div class="quantity-selector">
                            <span>Quantity:</span>
                            <button class="quantity-btn" onclick="app.decreaseQuantity(${product.id})">-</button>
                            <input type="number" class="quantity-input" id="qty_${product.id}" value="1" min="1" max="${product.quantity}">
                            <button class="quantity-btn" onclick="app.increaseQuantity(${product.id})">+</button>
                            <span class="unit-label">${product.unit}</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-primary">
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                            ${this.currentUser?.role === 'farmer' && product.farmer_id === this.currentUser.id ? 
                                `<button class="btn-secondary" onclick="app.editProduct(${product.id})">
                                    <i class="fas fa-edit"></i> Edit
                                </button>` : ''
                            }
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    addProduct() {
        const productData = {
            id: Date.now(),
            farmer_id: this.currentUser.id,
            name: document.getElementById('productName')?.value,
            category: document.getElementById('productCategory')?.value,
            price: parseFloat(document.getElementById('productPrice')?.value || 0),
            quantity: parseInt(document.getElementById('productQuantity')?.value || 0),
            unit: document.getElementById('productUnit')?.value,
            description: document.getElementById('productDescription')?.value,
            benefits: document.getElementById('productBenefits')?.value,
            images: [document.getElementById('productImage')?.value || 'https://via.placeholder.com/400x300?text=Product+Image'],
            location: this.currentUser.location || this.generateRandomLocation(),
            status: 'available',
            created_at: new Date().toISOString()
        };

        const products = this.getProducts();
        products.push(productData);
        this.saveProducts(products);

        this.hideModal('addProductModal');
        this.loadProducts();
        this.showNotification('Product added successfully!', 'success');

        // Reset form
        document.getElementById('addProductForm')?.reset();
    }

    increaseQuantity(productId) {
        const qtyInput = document.getElementById(`qty_${productId}`);
        if (qtyInput) {
            const currentQty = parseInt(qtyInput.value);
            const maxQty = parseInt(qtyInput.max);

            if (currentQty < maxQty) {
                qtyInput.value = currentQty + 1;
            }
        }
    }

    decreaseQuantity(productId) {
        const qtyInput = document.getElementById(`qty_${productId}`);
        if (qtyInput) {
            const currentQty = parseInt(qtyInput.value);

            if (currentQty > 1) {
                qtyInput.value = currentQty - 1;
            }
        }
    }

    filterProducts(searchTerm) {
        const products = this.getProducts();
        const filtered = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.renderFilteredProducts(filtered);
    }

    filterProductsByCategory(category) {
        const products = this.getProducts();
        const filtered = category ? products.filter(p => p.category === category) : products;
        this.renderFilteredProducts(filtered);
    }

    renderFilteredProducts(products) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.innerHTML = products.map(product => {
            const farmer = this.getUsers().find(u => u.id === product.farmer_id);
            return `
                <div class="product-card" data-product-id="${product.id}">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image"
                         onerror="this.src='https://via.placeholder.com/400x300?text=Product+Image'">
                    <div class="product-status status-${product.status}">
                        ${product.status.replace('_', ' ')}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${this.getTranslatedText(product, 'name')}</h3>
                        <p class="product-farmer">By: ${farmer ? farmer.name : 'Unknown'}</p>
                        <p class="product-location">📍 ${farmer ? farmer.address : 'Unknown'}</p>
                        <div class="product-price">₹${product.price}/${product.unit}</div>
                        <p class="product-description">${this.getTranslatedText(product, 'description')}</p>
                        ${product.benefits ? `<p class="product-benefits">💡 ${product.benefits}</p>` : ''}
                        <div class="quantity-selector">
                            <span>Quantity:</span>
                            <button class="quantity-btn" onclick="app.decreaseQuantity(${product.id})">-</button>
                            <input type="number" class="quantity-input" id="qty_${product.id}" value="1" min="1" max="${product.quantity}">
                            <button class="quantity-btn" onclick="app.increaseQuantity(${product.id})">+</button>
                            <span class="unit-label">${product.unit}</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-primary">
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Cart Management
    loadCart() {
        if (!this.currentUser) return;

        const savedCart = localStorage.getItem(`farmdirect_cart_${this.currentUser.id}`);
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
        this.updateCartCount();
    }

    saveCart() {
        if (this.currentUser) {
            localStorage.setItem(`farmdirect_cart_${this.currentUser.id}`, JSON.stringify(this.cart));
        }
        this.updateCartCount();
    }

    addToCart(productId) {
        const products = this.getProducts();
        const product = products.find(p => p.id === productId);
        const qtyInput = document.getElementById(`qty_${productId}`);
        const quantity = qtyInput ? parseInt(qtyInput.value) : 1;

        if (!product) {
            this.showNotification('Product not found', 'error');
            return;
        }

        // Check if product already in cart
        const existingItem = this.cart.find(item => item.product_id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                product_id: productId,
                product: product,
                quantity: quantity,
                price: product.price,
                added_at: new Date().toISOString()
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`, 'success');
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = this.cart.reduce((total, item) => total + item.quantity, 0);
        }
    }

    loadCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (!cartItems || !cartTotal) return;

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
            cartTotal.textContent = '0.00';
            return;
        }

        let total = 0;

        cartItems.innerHTML = this.cart.map(item => {
            const itemTotal = item.quantity * item.price;
            total += itemTotal;

            return `
                <div class="cart-item">
                    <img src="${item.product.images[0]}" alt="${item.product.name}" class="cart-item-image"
                         onerror="this.src='https://via.placeholder.com/80x80?text=Product'">
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.product.name}</h4>
                        <p class="cart-item-farmer">By: ${this.getUsers().find(u => u.id === item.product.farmer_id)?.name || 'Unknown'}</p>
                        <div class="cart-item-price">₹${item.price}/${item.product.unit}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn" onclick="app.updateCartQuantity(${item.product_id}, ${item.quantity - 1})">-</button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="app.updateCartQuantity(${item.product_id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn-error" onclick="app.removeFromCart(${item.product_id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        cartTotal.textContent = total.toFixed(2);
    }

    updateCartQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.product_id === productId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.loadCartModal();
            }
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.product_id !== productId);
        this.saveCart();
        this.loadCartModal();
        this.showNotification('Item removed from cart', 'success');
    }

    checkout() {
        const selectedPayment = document.querySelector('input[name="payment"]:checked');

        if (!selectedPayment) {
            this.showNotification('Please select a payment method', 'warning');
            return;
        }

        if (this.cart.length === 0) {
            this.showNotification('Your cart is empty', 'warning');
            return;
        }

        // Create order
        const order = {
            id: Date.now(),
            customer_id: this.currentUser.id,
            farmer_id: this.cart[0].product.farmer_id, // Simplified for demo
            items: this.cart,
            total: this.cart.reduce((sum, item) => sum + (item.quantity * item.price), 0),
            payment_method: selectedPayment.value,
            status: 'pending',
            created_at: new Date().toISOString(),
            delivery_address: this.currentUser.address
        };

        const orders = this.getOrders();
        orders.push(order);
        this.saveOrders(orders);

        // Clear cart
        this.cart = [];
        this.saveCart();

        // Close modal and show success
        this.hideModal('cartModal');
        this.showNotification(`Order placed successfully! Payment method: ${selectedPayment.value}`, 'success');

        // Refresh dashboard and orders
        this.loadDashboard();
        this.loadOrders();
    }

    // Storage Management
    loadStorageListings() {
        const listings = this.getStorageListings();
        const storageGrid = document.getElementById('storageGrid');

        if (!storageGrid) return;

        storageGrid.innerHTML = listings.map(listing => {
            const owner = this.getUsers().find(u => u.id === listing.owner_id);
            return `
                <div class="storage-card">
                    <h3 class="storage-title">${this.getTranslatedText(listing, 'title')}</h3>
                    <p class="storage-description">${listing.description}</p>
                    <div class="storage-details">
                        <div class="storage-detail">
                            <i class="fas fa-ruler-combined"></i>
                            <span>${listing.area} sq ft</span>
                        </div>
                        <div class="storage-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${owner ? owner.address : 'Location not specified'}</span>
                        </div>
                        <div class="storage-detail">
                            <i class="fas fa-phone"></i>
                            <span>${listing.contact}</span>
                        </div>
                    </div>
                    <div class="storage-features">
                        ${listing.features.map(feature => 
                            `<span class="feature-tag">${feature}</span>`
                        ).join('')}
                    </div>
                    <div class="storage-price">₹${listing.price.toLocaleString()}/${listing.unit}</div>
                    <div class="storage-actions">
                        <button class="btn-primary" onclick="app.contactStorageOwner(${listing.id})">
                            <i class="fas fa-phone"></i> Contact Owner
                        </button>
                        ${this.currentUser?.role === 'storage_owner' && listing.owner_id === this.currentUser.id ? 
                            `<button class="btn-secondary" onclick="app.editStorageListing(${listing.id})">
                                <i class="fas fa-edit"></i> Edit
                            </button>` : ''
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    addStorageListing() {
        const listingData = {
            id: Date.now(),
            owner_id: this.currentUser.id,
            title: document.getElementById('storageTitle')?.value,
            description: document.getElementById('storageDescription')?.value,
            area: parseInt(document.getElementById('storageArea')?.value || 0),
            price: parseInt(document.getElementById('storagePrice')?.value || 0),
            unit: 'monthly',
            features: (document.getElementById('storageFeatures')?.value || '').split('\n').filter(f => f.trim()),
            contact: document.getElementById('storageContact')?.value,
            location: this.currentUser.location || this.generateRandomLocation(),
            availability: 'available',
            created_at: new Date().toISOString()
        };

        const listings = this.getStorageListings();
        listings.push(listingData);
        this.saveStorageListings(listings);

        this.hideModal('addStorageModal');
        this.loadStorageListings();
        this.showNotification('Storage listing added successfully!', 'success');

        // Reset form
        document.getElementById('addStorageForm')?.reset();
    }

    contactStorageOwner(listingId) {
        const listing = this.getStorageListings().find(l => l.id === listingId);
        if (listing) {
            this.showNotification(`Contact: ${listing.contact}`, 'info');
        }
    }

    // Orders Management
    loadOrders() {
        const orders = this.getOrders();
        const ordersList = document.getElementById('ordersList');

        if (!ordersList) return;

        // Filter orders based on user role
        let userOrders = [];
        if (this.currentUser?.role === 'farmer') {
            userOrders = orders.filter(o => o.farmer_id === this.currentUser.id);
        } else if (this.currentUser?.role === 'customer' || this.currentUser?.role === 'retailer') {
            userOrders = orders.filter(o => o.customer_id === this.currentUser.id);
        }

        if (userOrders.length === 0) {
            ordersList.innerHTML = '<p class="text-center">No orders found</p>';
            return;
        }

        ordersList.innerHTML = userOrders.map(order => {
            const customer = this.getUsers().find(u => u.id === order.customer_id);
            const farmer = this.getUsers().find(u => u.id === order.farmer_id);

            return `
                <div class="order-card">
                    <div class="order-header">
                        <div class="order-id">Order #${order.id}</div>
                        <div class="order-status status-${order.status}">${order.status.toUpperCase()}</div>
                    </div>
                    <div class="order-details">
                        <p><strong>Date:</strong> ${new Date(order.created_at).toLocaleDateString()}</p>
                        <p><strong>Customer:</strong> ${customer ? customer.name : 'Unknown'}</p>
                        <p><strong>Farmer:</strong> ${farmer ? farmer.name : 'Unknown'}</p>
                        <p><strong>Payment:</strong> ${order.payment_method}</p>
                        <p><strong>Delivery Address:</strong> ${order.delivery_address}</p>
                    </div>
                    <div class="order-items">
                        <h4>Items:</h4>
                        ${order.items.map(item => 
                            `<div class="order-item">
                                <span>${item.product.name} × ${item.quantity}</span>
                                <span>₹${(item.quantity * item.price).toFixed(2)}</span>
                            </div>`
                        ).join('')}
                    </div>
                    <div class="order-total">
                        Total: ₹${order.total.toFixed(2)}
                    </div>
                </div>
            `;
        }).join('');
    }

    // Map Management
    initializeMap() {
        const mapElement = document.getElementById('interactiveMap');
        if (!mapElement || this.map) return;

        try {
            // Initialize Leaflet map
            this.map = L.map('interactiveMap').setView([11.0168, 76.9558], 8);

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(this.map);

            this.loadMapMarkers();
        } catch (error) {
            console.error('Error initializing map:', error);
        }
    }

    loadMapMarkers() {
        if (!this.map) return;

        // Add farmer markers
        const products = this.getProducts();
        const farmers = this.getUsers().filter(u => u.role === 'farmer');

        farmers.forEach(farmer => {
            if (farmer.location) {
                const farmerProducts = products.filter(p => p.farmer_id === farmer.id);
                const marker = L.marker([farmer.location.lat, farmer.location.lng])
                    .addTo(this.map)
                    .bindPopup(`
                        <div class="map-popup">
                            <h4>${farmer.name}</h4>
                            <p><strong>Speciality:</strong> ${farmer.speciality || 'Mixed farming'}</p>
                            <p><strong>Products:</strong> ${farmerProducts.length}</p>
                            <p><strong>Contact:</strong> ${farmer.phone}</p>
                            <button class="btn-primary btn-sm" onclick="app.viewFarmerProducts(${farmer.id})">
                                View Products
                            </button>
                        </div>
                    `);
            }
        });

        // Add storage markers
        const storageListings = this.getStorageListings();
        storageListings.forEach(listing => {
            if (listing.location) {
                const owner = this.getUsers().find(u => u.id === listing.owner_id);
                L.marker([listing.location.lat, listing.location.lng])
                    .addTo(this.map)
                    .bindPopup(`
                        <div class="map-popup">
                            <h4>${listing.title}</h4>
                            <p><strong>Area:</strong> ${listing.area} sq ft</p>
                            <p><strong>Price:</strong> ₹${listing.price}/month</p>
                            <p><strong>Owner:</strong> ${owner ? owner.name : 'Unknown'}</p>
                            <p><strong>Contact:</strong> ${listing.contact}</p>
                            <button class="btn-primary btn-sm" onclick="app.contactStorageOwner(${listing.id})">
                                Contact Owner
                            </button>
                        </div>
                    `);
            }
        });

        // Add user location if available
        if (this.currentUser?.location) {
            L.marker([this.currentUser.location.lat, this.currentUser.location.lng])
                .addTo(this.map)
                .bindPopup(`
                    <div class="map-popup">
                        <h4>Your Location</h4>
                        <p>${this.currentUser.name}</p>
                        <p>${this.currentUser.address}</p>
                    </div>
                `);
        }
    }

    locateUser() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;

                    if (this.map) {
                        this.map.setView([lat, lng], 12);

                        L.marker([lat, lng])
                            .addTo(this.map)
                            .bindPopup('Your current location')
                            .openPopup();
                    }

                    this.showNotification('Location found!', 'success');
                },
                (error) => {
                    this.showNotification('Unable to get your location', 'error');
                }
            );
        } else {
            this.showNotification('Geolocation not supported', 'error');
        }
    }

    viewFarmerProducts(farmerId) {
        this.navigateToPage('products');
        const products = this.getProducts().filter(p => p.farmer_id === farmerId);
        this.renderFilteredProducts(products);
    }

    // Utility Functions
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    showCart() {
        this.showModal('cartModal');
        this.loadCartModal();
    }

    showAddProductModal() {
        this.showModal('addProductModal');
    }

    showAddStorageModal() {
        this.showModal('addStorageModal');
    }

    navigateToProducts() {
        this.navigateToPage('products');
    }

    navigateToMap() {
        this.navigateToPage('map');
    }

    navigateToStorage() {
        this.navigateToPage('storage');
    }

    navigateToOrders() {
        this.navigateToPage('orders');
    }

    getTranslatedText(item, field) {
        const langField = `${field}_${this.currentLanguage}`;
        return item[langField] || item[field];
    }

    loadTranslations() {
        // Basic translations handling
        this.updateLanguage();
    }

    updateLanguage() {
        // Update all translatable elements
        this.loadProducts();
        this.loadStorageListings();
        if (this.currentUser) {
            this.loadDashboard();
        }
    }

    // Notifications
    showNotification(message, type = 'info') {
        const notifications = document.getElementById('notifications');
        if (!notifications) return;

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        notifications.appendChild(notification);

        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto remove
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Chatbot
    toggleChatbot() {
        this.chatbotExpanded = !this.chatbotExpanded;
        const chatbotBody = document.getElementById('chatbotBody');
        const chatbotToggle = document.getElementById('chatbotToggle');

        if (chatbotBody && chatbotToggle) {
            if (this.chatbotExpanded) {
                chatbotBody.style.display = 'flex';
                chatbotToggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
            } else {
                chatbotBody.style.display = 'none';
                chatbotToggle.innerHTML = '<i class="fas fa-chevron-up"></i>';
            }
        }
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        const chatMessages = document.getElementById('chatMessages');

        if (!chatInput?.value.trim() || !chatMessages) return;

        const message = chatInput.value.trim();

        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'user-message';
        userMessage.textContent = message;
        chatMessages.appendChild(userMessage);

        // Simulate bot response
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'bot-message';
            botMessage.textContent = this.getBotResponse(message);
            chatMessages.appendChild(botMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);

        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    getBotResponse(message) {
        message = message.toLowerCase();

        if (message.includes('hello') || message.includes('hi')) {
            return 'Hello! How can I help you today?';
        } else if (message.includes('product')) {
            return 'You can browse our fresh products in the Products section. We have vegetables, fruits, grains, dairy products and spices from verified farmers.';
        } else if (message.includes('payment')) {
            return 'We accept UPI payments through GPay, PhonePe, Paytm and also offer Buy Now Pay Later options for retailers.';
        } else if (message.includes('storage')) {
            return 'Check out our Storage section to find rental spaces for your agricultural products. We have climate-controlled and cold storage options available.';
        } else if (message.includes('order')) {
            return 'You can track your orders in the Orders section. We provide real-time updates on order status and delivery.';
        } else {
            return 'I can help you with information about products, payments, storage, orders, and more. What would you like to know?';
        }
    }

    startVoiceChat() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = this.currentLanguage === 'ta' ? 'ta-IN' : 'en-IN';

            recognition.onstart = () => {
                const voiceChatBtn = document.getElementById('voiceChatBtn');
                if (voiceChatBtn) {
                    voiceChatBtn.innerHTML = '<i class="fas fa-stop"></i>';
                }
                this.showNotification('Listening...', 'info');
            };

            recognition.onresult = (event) => {
                const result = event.results[0][0].transcript;
                const chatInput = document.getElementById('chatInput');
                if (chatInput) {
                    chatInput.value = result;
                    this.sendChatMessage();
                }
            };

            recognition.onerror = () => {
                this.showNotification('Voice recognition error', 'error');
                const voiceChatBtn = document.getElementById('voiceChatBtn');
                if (voiceChatBtn) {
                    voiceChatBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                }
            };

            recognition.onend = () => {
                const voiceChatBtn = document.getElementById('voiceChatBtn');
                if (voiceChatBtn) {
                    voiceChatBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                }
            };

            recognition.start();
        } else {
            this.showNotification('Voice recognition not supported', 'error');
        }
    }

    // Loading overlay
    showLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.remove('hidden');
        }
    }

    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }
}

// Initialize the application
console.log('Starting FarmDirect application...');
const app = new FarmDirectApp();

// Export for global access
window.app = app;

// Add some CSS for map icons and other elements
const style = document.createElement('style');
style.textContent = `
    .custom-div-icon {
        background: transparent !important;
        border: none !important;
        font-size: 24px;
    }

    .map-popup {
        min-width: 200px;
    }

    .map-popup h4 {
        margin: 0 0 10px 0;
        color: #2d5016;
    }

    .map-popup p {
        margin: 5px 0;
        font-size: 14px;
    }

    .btn-sm {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
    }

    .leaflet-popup-content-wrapper {
        border-radius: 8px;
    }

    .quantity-display {
        min-width: 40px;
        text-align: center;
        font-weight: bold;
    }
`;
document.head.appendChild(style);