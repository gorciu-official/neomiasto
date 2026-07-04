var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
// --------> clean up
window.name = '';
// --------> my time
function get_my_time() {
    var now = new Date();
    var hours = now.getUTCHours() + 2;
    var minutes = now.getUTCMinutes();
    if (hours >= 24)
        hours -= 24;
    var hStr = hours.toString().padStart(2, '0');
    var mStr = minutes.toString().padStart(2, '0');
    return "".concat(hStr, ":").concat(mStr);
}
function update_clock() {
    document.querySelector('footer .clock').textContent = get_my_time();
}
function init_clock() {
    update_clock();
    setInterval(function () {
        update_clock();
    }, 5 * 1000);
}
// --------> the :sparkles: navigation :sparkles:
function navigate(where) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b, _c;
        var _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    if (!(where.startsWith('/') && where !== '/')) return [3 /*break*/, 5];
                    return [4 /*yield*/, fetch(where)];
                case 1: return [4 /*yield*/, (_f.sent()).text()];
                case 2:
                    if (!(_f.sent()).includes("|__/|__/\\___/_/\\___/\\____/_/ /_/ /_/\\___/")) {
                        window.location.href = where;
                        return [2 /*return*/];
                    }
                    _a = document.querySelector('main');
                    _c = (_b = (new DOMParser())).parseFromString;
                    return [4 /*yield*/, fetch(where)];
                case 3: return [4 /*yield*/, (_f.sent()).text()];
                case 4:
                    _a.innerHTML = (_e = (_d = _c.apply(_b, [_f.sent(), 'text/html']).querySelector('main')) === null || _d === void 0 ? void 0 : _d.innerHTML) !== null && _e !== void 0 ? _e : 'You stumbled across something weird.';
                    history.pushState(null, "", window.location.hostname.includes('neocities') ? where.replaceAll('.html', '') : where);
                    return [3 /*break*/, 6];
                case 5:
                    window.location.href = where;
                    _f.label = 6;
                case 6: return [2 /*return*/];
            }
        });
    });
}
function init_navigation() {
    function navadd(a) {
        a.addEventListener('click', function (e) {
            var _a, _b;
            if (a.target)
                if (a.target.trim() !== '')
                    return;
            if (a.href.startsWith('#'))
                return;
            e.preventDefault();
            if (a.href.endsWith((_a = a.getAttribute('href')) !== null && _a !== void 0 ? _a : 'ssss')) {
                navigate((_b = a.getAttribute('href')) !== null && _b !== void 0 ? _b : 'ssss');
            }
            else {
                navigate(a.href);
            }
        });
    }
    document.querySelectorAll('a').forEach(function (el) {
        navadd(el);
    });
    var mo = new MutationObserver(function (mutates) {
        mutates.forEach(function (mutate) {
            if (!mutate.addedNodes)
                return;
            mutate.addedNodes.forEach(function (el2) {
                try {
                    if (!(el2 instanceof HTMLElement))
                        return;
                    if (el2.tagName.toLowerCase() !== 'a')
                        return;
                    navadd(el2);
                }
                catch (_a) { }
            });
        });
    });
    mo.observe(document.body, {
        childList: true,
        subtree: true
    });
}
// --------> external websites
function quit_external_websites() {
    var ph = window.location.pathname;
    if (!ph.startsWith('/'))
        ph = "/".concat(ph);
    navigate(ph);
}
function open_external_website(website) {
    document.querySelector('main').innerHTML = '';
    var frame = document.createElement('iframe');
    frame.src = website;
    frame.style.height = '100%';
    frame.style.width = '100%';
    frame.style.zIndex = '1000';
    frame.setAttribute('frameborder', '0');
    document.querySelector('main').appendChild(frame);
}
function get_featured_websites() {
    return __awaiter(this, void 0, void 0, function () {
        var parser, _a, _b, websitesElement, websites;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _b = (_a = new DOMParser()).parseFromString;
                    return [4 /*yield*/, fetch('/neighborhood.html')];
                case 1: return [4 /*yield*/, (_c.sent()).text()];
                case 2:
                    parser = _b.apply(_a, [_c.sent(), 'text/html']);
                    websitesElement = parser.querySelector('.websites-external');
                    websites = [];
                    websitesElement.querySelectorAll('p').forEach(function (websitesParagraphElement) {
                        websitesParagraphElement.querySelectorAll('a').forEach(function (a) {
                            var website = { url: a.href, buttonUrl: '' };
                            website.buttonUrl = a.querySelector('img').src;
                            websites.push(website);
                        });
                    });
                    return [2 /*return*/, websites];
            }
        });
    });
}
function init_taskbar_websites() {
    return __awaiter(this, void 0, void 0, function () {
        function set_animation() {
            var content = taskbar.querySelector('p');
            content.style.transform = "translateX(".concat(taskbar.offsetWidth, "px)");
            content.offsetHeight;
            content.style.animation = 'marquee 20s linear infinite';
            content.style.setProperty('--move-distance', "-".concat(taskbar.offsetWidth + content.scrollWidth, "px"));
        }
        var websites, taskbar, html;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, get_featured_websites()];
                case 1:
                    websites = _a.sent();
                    taskbar = document.querySelector('footer .buttons');
                    html = '<p>';
                    websites.forEach(function (website) {
                        html += "<a href=\"javascript:window.openExternalWebsite('".concat(website.url, "');\"><img alt=\"website external button\" src=\"").concat(website.buttonUrl, "\"></a>");
                    });
                    html += '</p>';
                    taskbar.innerHTML = html;
                    return [4 /*yield*/, Promise.all(Array.from(taskbar.querySelectorAll('img')).map(function (img) {
                            return new Promise(function (resolve) {
                                if (img.complete)
                                    return resolve(true);
                                img.onload = function () { return resolve(true); };
                                img.onerror = function () { return resolve(true); };
                            });
                        }))];
                case 2:
                    _a.sent();
                    set_animation();
                    window.addEventListener('resize', set_animation);
                    return [2 /*return*/];
            }
        });
    });
}
// --------> idea gen
var ideas = [
    'Tidy up your room!',
    'Hack NASA (just kidding... or not?)',
    'Write a song about potatoes.',
    'Make a website that screams when clicked.',
    'Count how many bricks are in your neighborhood.',
    'Replace every image on your computer with Nicolas Cage.',
    'Invent a new programming language with only one keyword.',
    'Draw a map of your room from memory.',
    'Try to write with your non-dominant hand for a day.',
    'Talk to your plants and ask them for life advice.',
    'Create a language only your cat understands.',
    'Write a poem using only error messages.',
    'Translate a random Wikipedia page into emojis.',
    'Create an AI that writes love letters to other AIs.',
    'Build a calculator that only gives wrong answers.',
    'Design a flag for your personal country.',
    'Start a cult dedicated to toast.',
    'Make a terminal-based game where nothing happens.',
    'Code a website that becomes increasingly glitchy the longer you stay on it.',
    'Record a podcast where you interview your past self.',
    'Invent a conspiracy theory and make a fanpage.',
    'Make a text adventure where the player never leaves their bed.',
    'Create an app that tells you to go outside (but never lets you close it).',
    'Compile a list of every noise your house makes at night.',
    'Attempt to teach your dog HTML.',
    'Build a task manager that rewards you with cat gifs.',
    'Program a digital pet that slowly becomes sentient.',
    'Redesign your site in Comic Sans only.',
    'Create a button that does nothing — and track how often people click it.',
    'Generate fake websites from alternate universes.',
    'Host a fake livestream of you doing nothing.',
    'Write a fanfic about your keyboard and mouse falling in love.',
    'Make an RPG game where you play as a depressed toaster.',
    'Turn error 404 pages into full mini-games.',
    'Display a random haiku every time someone opens devtools.',
    'Invent a new time zone just for your projects.',
    'Build a "Mood Generator" that just guesses wrong.',
    'List 1000 uses for an old USB stick.',
    'Make a fake AI assistant that gets progressively weirder.',
    'Add random pirate slang to your interface.',
    'Design a CAPTCHA that asks philosophical questions.',
    'Create a todo list where tasks delete *you* instead.',
    'Set up a CSS-only horror maze.',
    'Draw fake blueprints of your website\'s "architecture".',
    'Make a weather app that always says “acid rain incoming”.',
    'Replace every click sound with a goat scream.',
    'Build a simulator of your site\'s traffic… but from 1997.',
    'Write a terminal-based soap opera.',
    'Code a quiz that insults the player when they get it right.',
    'Let your site change fonts every second — randomly.'
];
function init_idea_gen() {
    var idea_gen = document.querySelector('#idea');
    if (idea_gen) {
        idea_gen.addEventListener('click', function () {
            idea_gen.textContent = ideas[Math.floor(Math.random() * ideas.length)];
        });
    }
}
// --------> themes
function init_theme() {
    if (localStorage.getItem('theme') == 'dark') {
        document.body.classList.add('dark-theme');
    }
    else {
        document.body.classList.remove('dark-theme');
    }
}
function switch_theme() {
    if (!document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        init_theme();
    }
    else {
        localStorage.setItem('theme', 'light');
        init_theme();
    }
}
// --------> init
function init() {
    init_theme();
    init_clock();
    init_taskbar_websites();
    init_idea_gen();
    init_navigation();
    window.switchTheme = switch_theme;
    window.quitExternalWebsites = quit_external_websites;
    window.openExternalWebsite = open_external_website;
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
}
else {
    init();
}
