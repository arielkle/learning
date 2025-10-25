// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcons = menuButton.querySelectorAll('svg');
    const navLinks = mobileMenu.querySelectorAll('.nav-link'); // Select links inside mobile menu

    if (menuButton && mobileMenu && menuIcons.length === 2) {
        menuButton.addEventListener('click', () => {
            const expanded = menuButton.getAttribute('aria-expanded') === 'true' || false;
            menuButton.setAttribute('aria-expanded', !expanded);
            mobileMenu.classList.toggle('hidden');
            menuIcons[0].classList.toggle('hidden'); // Toggle burger icon
            menuIcons[1].classList.toggle('hidden'); // Toggle close icon
        });

        // Add event listeners to close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuButton.setAttribute('aria-expanded', 'false');
                mobileMenu.classList.add('hidden');
                menuIcons[0].classList.remove('hidden'); // Show burger
                menuIcons[1].classList.add('hidden'); // Hide close
            });
        });

    } else {
        console.error("Mobile menu elements not found correctly.");
    }


    // --- Tabs Functionality ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    const colorMap = {
        'cognitive-skills': 'blue',
        'emotional-skills': 'orange',
        'social-skills': 'green',
        'physical-skills': 'purple'
    };

    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetId = button.dataset.target;
                const targetColor = colorMap[targetId] || 'gray'; // Default color

                // Update button styles
                tabButtons.forEach(btn => {
                    const btnColor = colorMap[btn.dataset.target] || 'gray';
                    btn.classList.remove('active', `border-${btnColor}-500`, `text-${btnColor}-600`, 'font-semibold');
                    btn.classList.add('border-transparent', 'text-gray-500', `hover:text-${btnColor}-600`, `hover:border-${btnColor}-300`, 'font-medium');
                });
                button.classList.add('active', `border-${targetColor}-500`, `text-${targetColor}-600`, 'font-semibold');
                button.classList.remove('border-transparent', 'text-gray-500', 'font-medium');

                // Update content visibility
                tabContents.forEach(content => {
                    if (content.id === targetId) {
                        content.classList.add('active');
                    } else {
                        content.classList.remove('active');
                    }
                });
            });
        });
    } else {
        console.error("Tab elements not found correctly.");
    }


    // --- Skill Block Generation ---
    function createSkillBlock(title, content, colorClass = 'blue') {
        // Ensure colorClass is safe (basic validation)
        const safeColor = ['blue', 'orange', 'green', 'purple'].includes(colorClass) ? colorClass : 'gray';
        return `
            <div class="skill-block">
                <h4 class="skill-title text-${safeColor}-700">${title}</h4>
                <p class="skill-description">${content}</p>
            </div>
        `;
    }

    // Function to inject skill blocks into the correct tab container
    function injectSkillBlocks(containerId, skills, color) {
        const container = document.getElementById(containerId);
        if (container) {
            let htmlContent = '';
            skills.forEach(skill => {
                htmlContent += createSkillBlock(skill.title, skill.content, color);
            });
            container.innerHTML = htmlContent;
        } else {
            console.error(`Container with ID ${containerId} not found.`);
        }
    }

    // Define skill data (Example structure, replace with your actual data)
    const cognitiveSkillsData = [
        { title: '1. אוריינות לשונית', content: 'היכולת להשתמש בשפה דבורה וכתובה למגוון מטרות חברתיות, לימודיות ואישיות. היא כוללת את היכולת להבין ולהעריך טקסטים דבורים וכתובים ולהתמצא בהם, לבטא מחשבות ורגשות, לנסח רעיונות ודעות ולהגן עליהם, להציג מידע בצורה בהירה ולכידה ולנהל תקשורת איכותית עם אחרים. כל זאת בהתאמה לנסיבות ולקהל היעד ומתוך ידיעה של הלשון, היכרות עם אוצרותיה ובזיקה למטען התרבותי והחברתי שהיא נושאת.' },
        { title: '2. אוריינות מתמטית', content: 'היכולת לייצג מצבים ותופעות בשפה מתמטית, וליישם ידע, מיומנויות ואסטרטגיות חשיבה מתמטיים (אודות נתונים, כמויות, גיאומטריה, תבניות) למגוון צרכים בהקשרים לימודיים וחוץ לימודיים.' },
        { title: '3. אוריינות מדעית', content: 'היכולת לעשות שימוש בידע, מושגים ורעיונות מדעיים על מנת לתאר ולהסביר תופעות, לזהות שאלות לחקירה מדעית, להסיק מסקנות מבוססות ראיות ולהשתמש בנתונים אובייקטיביים וידע מדעי בהיבטים לימודיים חברתיים ואישיים, מתוך הבנת הרלוונטיות והנחיצות של המדע לחיי היום. יכולת זו מובילה לגיבוש זהות מדעית ומאפשרת אקטיביות בחתירה לצדק חברתי וסביבתי.' },
        { title: '4. חשיבה ביקורתית', content: 'היכולת לבחון ולהעריך מידע, דעות או רעיונות באופן מושכל, לגבש דעה או עמדה באופן עצמאי, לבחור בין חלופות ולקבל החלטות מנומקות.' },
        { title: '5. חשיבה יצירתית', content: 'היכולת לחשוב על נושאים מוכרים בדרכים חדשות, להציע הסברים או פתרונות חלופיים, לייצר הקשרים חדשים בין תחומי ידע שונים, ולהפיק תוצרים מקוריים, רלוונטיים ובעלי ערך.' },
        { title: '6. אוריינות דיגיטלית', content: 'היכולת להשתמש בטכנולוגיות מידע ותקשורת למגוון צרכים ומטרות אישיות, קבוצתיות וחברתיות לימודיות ובחיי היום-יום, באופן הולם, יעיל ואחראי ולהסתגל במהירות לשינויים ולהתפתחויות טכנולוגיים.' },
        { title: '7. אוריינות מידע', content: 'היכולת להגדיר את המידע הנדרש, לאתרו, לארגנו להעריכו ולהציג אותו בצורה מושכלת.' }
    ];

    const emotionalSkillsData = [
        { title: '8. מודעות עצמית', content: 'הכרת הנטיות והמאפיינים של העצמי ומודעות לתהליכים פנימיים.' },
        { title: '9. הכוונה עצמית', content: 'היכולת לניהול עצמי (self-regulation) הכוללת ויסות עצמי, הנעה עצמית וחוסן, המאפשרת התמודדות עם לחצים ומשברים.' }
    ];

    const socialSkillsData = [
        { title: '10. מודעות חברתית', content: 'היכולת להבין מצבים חברתיים והתנהגות של אנשים אחרים מתוך פתיחות ורגישות כלפי אחרים דומים ושונים.' },
        { title: '11. התנהלות חברתית', content: 'היכולת ליצור ולשמר מערכות יחסים חיוביות ומתגמלות במגוון רחב של הקשרים והיכולת לשתף פעולה.' },
        { title: '12. אוריינות גלובלית', content: 'היכולת להתמצא ולגלות אכפתיות כלפי סוגיות גלובליות; לגלות סקרנות, פתיחות ואמפתיה כלפי אנשים מתרבויות וקבוצות אחרות, לשתף פעולה עימם ולכבד נורמות חברתיות.' }
    ];

    const physicalSkillsData = [
        { title: '13. אוריינות גופנית-בריאותית', content: 'היכולת להבין מידע בריאותי, להשתתף בפעילות גופנית עקבית מגוונת ומותאמת וליישם אורח חיים בריא ומאוזן.' }
    ];

    // Inject the skills into their respective containers
    injectSkillBlocks('cognitive-skills', cognitiveSkillsData, 'blue');
    injectSkillBlocks('emotional-skills', emotionalSkillsData, 'orange');
    injectSkillBlocks('social-skills', socialSkillsData, 'green');
    injectSkillBlocks('physical-skills', physicalSkillsData, 'purple');

}); // End of DOMContentLoaded listener

