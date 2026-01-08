// DOM Elements
const uploadForm = document.getElementById('phone-upload-form');
const uploadArea = document.getElementById('upload-area');
const fileInput = document.getElementById('phone-images');
const imagePreview = document.getElementById('image-preview');
const resetBtn = document.querySelector('.reset-btn');
const copyUrlBtn = document.getElementById('copy-url-btn');
const listingsContainer = document.getElementById('listings-container');
const noListingsMessage = document.getElementById('no-listings-message');
const successModal = document.getElementById('success-modal');
const detailsModal = document.getElementById('details-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const closeModalX = document.querySelectorAll('.close-modal');
const viewListingBtn = document.getElementById('view-listing-btn');
const closeDetailsBtn = document.getElementById('close-details-btn');
const contactSellerBtn = document.getElementById('contact-seller-btn');
const referenceNumber = document.getElementById('reference-number');
const detailsModalBody = document.getElementById('details-modal-body');

// Filter elements
const filterBrand = document.getElementById('filter-brand');
const filterCondition = document.getElementById('filter-condition');
const filterSort = document.getElementById('filter-sort');
const resetFiltersBtn = document.getElementById('reset-filters');

// Navigation links
const scrollToListingsLinks = document.querySelectorAll('.scroll-to-listings');
const scrollToUploadLinks = document.querySelectorAll('.scroll-to-upload');

// Store all listings
let allListings = [
    {
        id: 1,
        brand: "Apple",
        model: "iPhone 12 Pro",
        condition: "good",
        conditionText: "Good",
        storage: "256GB",
        price: 5500,
        year: 2021,
        description: "Minor signs of use but works perfectly. Includes original charger and box. Battery health at 85%.",
        name: "John Smith",
        contact: "john@example.com",
        date: "2 days ago",
        dateValue: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
        id: 2,
        brand: "Samsung",
        model: "Galaxy S21 Ultra",
        condition: "excellent",
        conditionText: "Excellent",
        storage: "512GB",
        price: 7500,
        year: 2022,
        description: "Like new condition, used for only 6 months. Includes all accessories and original box. No scratches or dents.",
        name: "Sarah Johnson",
        contact: "sarah@example.com",
        date: "1 day ago",
        dateValue: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
        id: 3,
        brand: "Google",
        model: "Pixel 6",
        condition: "fair",
        conditionText: "Fair",
        storage: "128GB",
        price: 3200,
        year: 2021,
        description: "Visible wear on corners but screen is perfect. Works well, includes charger.",
        name: "Mike Wilson",
        contact: "mike@example.com",
        date: "3 days ago",
        dateValue: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
        id: 4,
        brand: "OnePlus",
        model: "9 Pro",
        condition: "excellent",
        conditionText: "Excellent",
        storage: "256GB",
        price: 4800,
        year: 2022,
        description: "Mint condition, used for only 3 months. Includes original accessories, case, and screen protector.",
        name: "Emma Davis",
        contact: "emma@example.com",
        date: "4 days ago",
        dateValue: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    },
    {
        id: 5,
        brand: "Apple",
        model: "iPhone 13",
        condition: "good",
        conditionText: "Good",
        storage: "128GB",
        price: 6500,
        year: 2022,
        description: "Good condition with minor scratches on back. Screen is perfect. Includes charger.",
        name: "Robert Brown",
        contact: "robert@example.com",
        date: "5 days ago",
        dateValue: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
        id: 6,
        brand: "Samsung",
        model: "Galaxy A52",
        condition: "fair",
        conditionText: "Fair",
        storage: "128GB",
        price: 2200,
        year: 2021,
        description: "Fair condition, works well but has some scratches on screen. Good budget phone.",
        name: "Lisa Taylor",
        contact: "lisa@example.com",
        date: "6 days ago",
        dateValue: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load listings
    filterAndDisplayListings();
    
    // Set up upload area click event
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Set up file input change event
    fileInput.addEventListener('change', handleFileSelect);
    
    // Set up drag and drop for upload area
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#1a73e8';
        uploadArea.style.backgroundColor = 'rgba(26, 115, 232, 0.1)';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#dadce0';
        uploadArea.style.backgroundColor = '';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#dadce0';
        uploadArea.style.backgroundColor = '';
        
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            handleFileSelect();
        }
    });
    
    // Set up form submission
    uploadForm.addEventListener('submit', handleFormSubmit);
    
    // Set up reset button
    resetBtn.addEventListener('click', resetForm);
    
    // Set up copy URL button
    copyUrlBtn.addEventListener('click', copyWebsiteUrl);
    
    // Set up filter events
    filterBrand.addEventListener('change', filterAndDisplayListings);
    filterCondition.addEventListener('change', filterAndDisplayListings);
    filterSort.addEventListener('change', filterAndDisplayListings);
    resetFiltersBtn.addEventListener('click', resetFilters);
    
    // Set up modal close buttons
    closeModalBtn.addEventListener('click', () => {
        successModal.style.display = 'none';
    });
    
    closeDetailsBtn.addEventListener('click', () => {
        detailsModal.style.display = 'none';
    });
    
    closeModalX.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.closest('#success-modal')) {
                successModal.style.display = 'none';
            } else if (this.closest('#details-modal')) {
                detailsModal.style.display = 'none';
            }
        });
    });
    
    viewListingBtn.addEventListener('click', () => {
        successModal.style.display = 'none';
        // Scroll to browse section
        document.querySelector('.browse-section').scrollIntoView({ behavior: 'smooth' });
    });
    
    contactSellerBtn.addEventListener('click', () => {
        const email = contactSellerBtn.getAttribute('data-email');
        if (email) {
            window.location.href = `mailto:${email}?subject=Inquiry about phone listing`;
        }
    });
    
    // Set up navigation links
    scrollToListingsLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('.browse-section').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    scrollToUploadLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('.upload-section').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
        if (e.target === detailsModal) {
            detailsModal.style.display = 'none';
        }
    });
    
    // Set current year in footer if needed
    document.querySelector('.footer-bottom p').innerHTML = document.querySelector('.footer-bottom p').innerHTML.replace('2025', new Date().getFullYear());
});

// Handle file selection for image upload
function handleFileSelect() {
    imagePreview.innerHTML = '';
    
    if (fileInput.files.length > 0) {
        const files = Array.from(fileInput.files);
        
        // Limit to 5 images
        const limitedFiles = files.slice(0, 5);
        
        limitedFiles.forEach((file, index) => {
            if (!file.type.match('image.*')) {
                alert('Only image files are allowed.');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.classList.add('preview-image');
                img.alt = `Phone image ${index + 1}`;
                imagePreview.appendChild(img);
            };
            
            reader.readAsDataURL(file);
        });
        
        if (files.length > 5) {
            alert('Only the first 5 images will be uploaded.');
        }
        
        // Update upload area text
        uploadArea.innerHTML = `
            <i class="fas fa-check-circle upload-icon" style="color:#34a853;"></i>
            <p>${limitedFiles.length} image${limitedFiles.length > 1 ? 's' : ''} selected</p>
            <p class="upload-hint">Click or drag to change images</p>
        `;
    }
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const brand = document.getElementById('phone-brand').value;
    const model = document.getElementById('phone-model').value;
    const condition = document.getElementById('phone-condition').value;
    const storage = document.getElementById('phone-storage').value;
    const price = document.getElementById('phone-price').value;
    const year = document.getElementById('phone-year').value;
    const description = document.getElementById('phone-description').value;
    const name = document.getElementById('seller-name').value;
    const contact = document.getElementById('seller-contact').value;
    
    // Validate price
    if (price < 100) {
        alert('Please enter a price of at least ZAR 100.');
        return;
    }
    
    // Create phone listing object
    const phoneListing = {
        id: allListings.length + 1,
        brand,
        model,
        condition,
        conditionText: document.getElementById('phone-condition').options[document.getElementById('phone-condition').selectedIndex].text.split(' ')[0],
        storage,
        price: parseFloat(price),
        year: parseInt(year),
        description,
        name,
        contact,
        date: "Just now",
        dateValue: new Date()
    };
    
    // In a real app, you would send this data to a server
    console.log('Phone listing submitted:', phoneListing);
    
    // Add to listings array
    allListings.unshift(phoneListing);
    
    // Generate a reference number
    const refNum = 'MAV-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    referenceNumber.textContent = refNum;
    
    // Show success modal
    successModal.style.display = 'flex';
    
    // Update the listings display
    filterAndDisplayListings();
    
    // Reset form after submission
    setTimeout(() => {
        resetForm();
    }, 100);
}

// Reset the form
function resetForm() {
    uploadForm.reset();
    imagePreview.innerHTML = '';
    fileInput.value = '';
    
    // Reset upload area to original state
    uploadArea.innerHTML = `
        <i class="fas fa-cloud-upload-alt upload-icon"></i>
        <p>Drag & drop images here or <span class="browse-link">browse</span></p>
        <p class="upload-hint">Supports JPG, PNG up to 5MB each</p>
    `;
}

// Copy website URL to clipboard
function copyWebsiteUrl() {
    const url = 'https://share.google/4VwVN4c7AZ5kK3WTT';
    
    navigator.clipboard.writeText(url).then(() => {
        // Visual feedback
        const originalText = copyUrlBtn.innerHTML;
        copyUrlBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyUrlBtn.style.backgroundColor = '#34a853';
        copyUrlBtn.style.color = 'white';
        copyUrlBtn.style.borderColor = '#34a853';
        
        setTimeout(() => {
            copyUrlBtn.innerHTML = originalText;
            copyUrlBtn.style.backgroundColor = '';
            copyUrlBtn.style.color = '';
            copyUrlBtn.style.borderColor = '#1a237e';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy URL: ', err);
        alert('Failed to copy URL to clipboard. Please copy it manually.');
    });
}

// Filter and display listings
function filterAndDisplayListings() {
    const brandFilter = filterBrand.value;
    const conditionFilter = filterCondition.value;
    const sortFilter = filterSort.value;
    
    // Filter listings
    let filteredListings = allListings.filter(listing => {
        // Brand filter
        if (brandFilter !== 'all' && listing.brand !== brandFilter) {
            return false;
        }
        
        // Condition filter
        if (conditionFilter !== 'all' && listing.condition !== conditionFilter) {
            return false;
        }
        
        return true;
    });
    
    // Sort listings
    filteredListings.sort((a, b) => {
        switch(sortFilter) {
            case 'newest':
                return b.dateValue - a.dateValue;
            case 'oldest':
                return a.dateValue - b.dateValue;
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            default:
                return b.dateValue - a.dateValue;
        }
    });
    
    // Display listings
    displayListings(filteredListings);
}

// Display listings in the container
function displayListings(listings) {
    listingsContainer.innerHTML = '';
    
    if (listings.length === 0) {
        noListingsMessage.style.display = 'block';
        return;
    }
    
    noListingsMessage.style.display = 'none';
    
    listings.forEach(listing => {
        const listingElement = document.createElement('div');
        listingElement.className = 'phone-listing';
        listingElement.setAttribute('data-id', listing.id);
        
        // Truncate description for listing view
        const shortDescription = listing.description.length > 100 
            ? listing.description.substring(0, 100) + '...' 
            : listing.description;
        
        listingElement.innerHTML = `
            <div class="listing-header">
                <h4>${listing.brand} ${listing.model}</h4>
                <div class="listing-price">ZAR ${listing.price.toLocaleString()}</div>
            </div>
            <div class="listing-details">
                <span>${listing.conditionText}</span>
                <span>${listing.storage}</span>
                <span>${listing.year}</span>
            </div>
            <div class="listing-description">${shortDescription}</div>
            <div class="listing-footer">
                <div class="listing-date">
                    <i class="far fa-clock"></i> ${listing.date}
                </div>
                <button class="view-details-btn" data-id="${listing.id}">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        `;
        
        listingsContainer.appendChild(listingElement);
        
        // Add click event to view details button
        const viewDetailsBtn = listingElement.querySelector('.view-details-btn');
        viewDetailsBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            showListingDetails(listing.id);
        });
        
        // Add click event to entire listing
        listingElement.addEventListener('click', function() {
            showListingDetails(listing.id);
        });
    });
}

// Show listing details in modal
function showListingDetails(listingId) {
    const listing = allListings.find(l => l.id === listingId);
    
    if (!listing) return;
    
    // Set contact email on contact button
    contactSellerBtn.setAttribute('data-email', listing.contact);
    
    // Populate modal with listing details
    detailsModalBody.innerHTML = `
        <div class="details-content">
            <div class="details-header">
                <h4>${listing.brand} ${listing.model}</h4>
                <div class="details-price">ZAR ${listing.price.toLocaleString()}</div>
            </div>
            
            <div class="details-info">
                <div class="detail-item">
                    <div class="detail-label">Condition</div>
                    <div class="detail-value">${listing.conditionText}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Storage</div>
                    <div class="detail-value">${listing.storage}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Year</div>
                    <div class="detail-value">${listing.year}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Brand</div>
                    <div class="detail-value">${listing.brand}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Listed</div>
                    <div class="detail-value">${listing.date}</div>
                </div>
            </div>
            
            <div class="details-description">
                <h5>Description</h5>
                <p>${listing.description}</p>
            </div>
            
            <div class="details-contact">
                <h5>Seller Information</h5>
                <p><strong>Name:</strong> ${listing.name}</p>
                <p><strong>Contact:</strong> ${listing.contact}</p>
            </div>
        </div>
    `;
    
    // Show the modal
    detailsModal.style.display = 'flex';
}

// Reset filters
function resetFilters() {
    filterBrand.value = 'all';
    filterCondition.value = 'all';
    filterSort.value = 'newest';
    filterAndDisplayListings();
}