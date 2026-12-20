document.addEventListener("DOMContentLoaded", function () {
    // 1. Browser Tab Icon (Favicon)
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = 'images/logo.jpg';

    // 2. Header (Logo + Contact link + admztechnovation0nline naam)
    const header = document.querySelector("header");
    if (header) {
        header.innerHTML = `
            <div class="container nav-bar">
                <a href="index.html" class="logo" style="display: flex; align-items: center; gap: 10px; text-decoration: none;">
                    <img src="images/logo.jpg" alt="ADMZ Technovation Logo" style="height: 50px; width: auto; display: block;">
                    <span>admztechnovation0nline</span>
                </a>
                <nav>
                    <a href="index.html">Home</a>
                    <a href="about.html">About Us</a>
                    <a href="contact.html">Contact</a>
                    <a href="privacy.html">Privacy Policy</a>
                    <a href="disclaimer.html">Disclaimer</a>
                    <a href="terms.html">Terms</a>
                </nav>
            </div>
        `;
    }

    // 3. Footer (Logo + Disclaimer text + Contact link)
    const footer = document.querySelector("footer");
    if (footer) {
        footer.innerHTML = `
            <div class="container">
                <div style="margin-bottom: 15px;">
                    <a href="index.html">
                        <img src="images/logo.jpg" alt="ADMZ Technovation Logo" style="height: 45px; width: auto; margin: 0 auto; display: block;">
                    </a>
                </div>
                <h3>admztechnovation0nline</h3>
                <p class="disclaimer-text">admztechnovation0nline blog is an independent educational publication sharing practical home networking and consumer electronics guides. We are not affiliated with, endorsed by, or officially connected with Amazon, any ISP, or third-party hardware manufacturers.</p>
                <div class="footer-links">
                    <a href="about.html">About Us</a>
                    <a href="contact.html">Contact</a>
                    <a href="privacy.html">Privacy Policy</a>
                    <a href="terms.html">Terms & Conditions</a>
                    <a href="disclaimer.html">Disclaimer</a>
                </div>
                <p class="copyright">© 2026 admztechnovation0nline.blog All rights reserved.</p>
            </div>
        `;
    }

    // 4. Post-1 aur Post-2 ki Exact Reference Images
    const pageImages = {
        "post1-img1": "images/firestick-issue-1.jpg",
        "post1-img2": "images/firestick-issue-2.jpg",
        "post2-img1": "images/wifi-slow-1.jpg",
        "post2-img2": "images/wifi-slow-2.jpg"
    };

    document.querySelectorAll("[data-img]").forEach(function (box) {
        const key = box.getAttribute("data-img");
        if (pageImages[key]) {
            box.innerHTML = `<img src="${pageImages[key]}" alt="${key}" style="width: 100%; max-width: 650px; height: auto; margin: 15px auto; border-radius: 8px; display: block;">`;
        }
    });
});
