// auth-guard.js — أضفه في كل صفحة محمية
import { initializeApp }    from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

const firebaseConfig = {
    apiKey:            "AIzaSyCDjlhmYfvHbl80uYJzrdI3hvDXTU4fvKU",
    authDomain:        "zuhrani-37d87.firebaseapp.com",
    projectId:         "zuhrani-37d87",
    storageBucket:     "zuhrani-37d87.firebasestorage.app",
    messagingSenderId: "984909230161",
    appId:             "1:984909230161:web:1e6351867dc785c0b74870"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// إخفاء الصفحة حتى يتم التحقق
document.documentElement.style.visibility = 'hidden';

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.documentElement.style.visibility = 'visible';
    } else {
        window.location.replace('/login.html');
    }
});
