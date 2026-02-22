// Dane demo aplikacji
const demoData = {
    maszyny: [
        { id: 'PH-50', nazwa: 'Prasa hydrauliczna PH-50', typ: 'Hydrauliczna', lokalizacja: 'Hala A-3', status: 'sprawna', zgloszenia: 15, rok: 2020 },
        { id: 'ALT-200', nazwa: 'Tester alternatorów ALT-200', typ: 'Elektryczna', lokalizacja: 'Hala B-1', status: 'obsługa', zgloszenia: 8, rok: 2019 },
        { id: 'MIG-300', nazwa: 'Spawarka MIG-300', typ: 'Elektryczna', lokalizacja: 'Hala A-5', status: 'awaria', zgloszenia: 23, rok: 2021 },
        { id: 'CNC-500', nazwa: 'Tokarka CNC-500', typ: 'Elektryczna', lokalizacja: 'Hala B-2', status: 'sprawna', zgloszenia: 5, rok: 2018 },
        { id: 'ULTRA-100', nazwa: 'Myjka ultradźwiękowa ULTRA-100', typ: 'Pneumatyczna', lokalizacja: 'Hala A-1', status: 'przegląd', zgloszenia: 12, rok: 2020 },
        { id: 'KOMP-50', nazwa: 'Kompresor śrubowy KOMP-50', typ: 'Pneumatyczna', lokalizacja: 'Zewnątrz', status: 'sprawna', zgloszenia: 3, rok: 2022 }
    ],
    uzytkownicy: {
        'serwisant@test.pl': { haslo: 'test123', rola: 'serwisant', imie: 'Jan Kowalski' },
        'kierownik@test.pl': { haslo: 'test123', rola: 'kierownik', imie: 'Adam Nowak' },
        'magazyn@test.pl': { haslo: 'test123', rola: 'magazyn', imie: 'Marek Magazynier' }
    }
};

// Stan aplikacji
let currentUser = null;
let currentRole = null;
let zgloszeniaData = [];

// Inicjalizacja
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('ur_user');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        loginUser(userData.email, userData.rola, userData.imie);
    }
    populateMachines();
    initDemoData();
});

function initDemoData() {
    // Przykładowe zgłoszenia na start
    zgloszeniaData = [
        {
            id: 'ZGL-A7B2C9',
            dataZgloszenia: '22.02.2026 08:15',
            serwisant: 'Jan Kowalski',
            maszyna: 'PH-50',
            nazwaCzesci: 'Siłownik pneumatyczny D100',
            indeks: 'PNEU-SIL-100',
            ilosc: 2,
            priorytet: 'pilny',
            status: 'Wydanie z magazynu',
            decyzja: 'zaakceptowane',
            typDokumentu: 'RW',
            numerDokumentu: 'RW/2026/02/847',
            dataDecyzji: '22.02.2026 08:20',
            uwagi: 'Przeciek oleju z głównego siłownika'
        },
        {
            id: 'ZGL-D4E5F1',
            dataZgloszenia: '22.02.2026 09:30',
            serwisant: 'Piotr Nowak',
            maszyna: 'ALT-200',
            nazwaCzesci: 'Szczotki węglowe',
            indeks: 'ELE-SZC-45',
            ilosc: 10,
            priorytet: 'normalny',
            status: 'Zamówienie do dostawcy',
            decyzja: 'zaakceptowane',
            typDokumentu: 'ZZ',
            numerDokumentu: 'ZZ/2026/02/156',
            dataDecyzji: '22.02.2026 09:35',
            uwagi: 'Zapasowe na regenerację alternatorów'
        },
        {
            id: 'ZGL-G8H2J3',
            dataZgloszenia: '22.02.2026 10:45',
            serwisant: 'Anna Wiśniewska',
            maszyna: 'MIG-300',
            nazwaCzesci: 'Dysza gazowa M15',
            indeks: 'SPA-DYS-15',
            ilosc: 1,
            priorytet: 'krytyczny',
            status: 'Nowe - Oczekuje na akceptację',
            decyzja: '',
            typDokumentu: '',
            numerDokumentu: '',
            dataDecyzji: '',
            uwagi: 'Spawarka nie pracuje - brak gazu osłonowego'
        },
        {
            id: 'ZGL-K5L7M9',
            dataZgloszenia: '22.02.2026 11:20',
            serwisant: 'Marek Lewandowski',
            maszyna: 'CNC-500',
            nazwaCzesci: 'Wrzeciono tokarskie',
            indeks: 'TOK-WRZ-200',
            ilosc: 1,
            priorytet: 'normalny',
            status: 'Odrzucone przez kierownika',
            decyzja: 'odrzucone',
            typDokumentu: '',
            numerDokumentu: '',
            dataDecyzji: '22.02.2026 11:25',
            uwagi: 'Brak środków w budżecie na ten miesiąc'
        },
        {
            id: 'ZGL-N1P6R4',
            dataZgloszenia: '22.02.2026 14:10',
            serwisant: 'Jan Kowalski',
            maszyna: 'ULTRA-100',
            nazwaCzesci: 'Pompa wodna ciśnieniowa',
            indeks: 'HYDR-PMP-80',
            ilosc: 1,
            priorytet: 'pilny',
            status: 'Zaakceptowane - W realizacji',
            decyzja: 'zaakceptowane',
            typDokumentu: '',
            numerDokumentu: '',
            dataDecyzji: '22.02.2026 14:15',
            uwagi: 'Hałas przy pracy pompy, spadek wydajności'
        }
    ];
}

// Logowanie
function login() {
    const email = document.getElementById('user-email').value;
    const password = document.getElementById('user-password').value;
    const rola = document.getElementById('user-role').value;
    
    if (!rola) {
        alert('Wybierz rolę!');
        return;
    }
    
    const user = demoData.uzytkownicy[email];
    if (user && user.haslo === password && user.rola === rola) {
        loginUser(email, rola, user.imie);
        localStorage.setItem('ur_user', JSON.stringify({ email, rola, imie: user.imie }));
    } else {
        alert('Błędne dane logowania!\n\nDostępne konta:\n• serwisant@test.pl / test123\n• kierownik@test.pl / test123\n• magazyn@test.pl / test123');
    }
}

function loginUser(email, rola, imie) {
    currentUser = { email, imie };
    currentRole = rola;
    
    document.getElementById('current-user').textContent = imie;
    document.getElementById('zgl-serwisant').value = imie;
    
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    
    adjustUIForRole();
    loadDashboard();
    showView('dashboard');
}

function logout() {
    localStorage.removeItem('ur_user');
    location.reload();
}

function adjustUIForRole() {
    const noweBtn = document.querySelector('[data-view="nowe"]');
    
    if (currentRole === 'magazyn') {
        noweBtn.style.display = 'none';
    }
}

// Nawigacja
function showView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(`view-${viewName}`).classList.remove('hidden');
    document.querySelector(`[data-view="${viewName}"]`).classList.add('active');
    
    if (viewName === 'zgloszenia') loadZgloszenia();
    if (viewName === 'maszyny') loadMaszyny();
    if (viewName === 'dashboard') loadDashboard();
}

// Maszyny
function populateMachines() {
    const select = document.getElementById('zgl-maszyna');
    select.innerHTML = '<option value="">Wybierz maszynę...</option>';
    demoData.maszyny.forEach(m => {
        const option = document.createElement('option');
        option.value = m.id;
        option.textContent = `${m.nazwa} (${m.lokalizacja})`;
        select.appendChild(option);
    });
}

function loadMaszyny() {
    const grid = document.getElementById('machines-grid');
    grid.innerHTML = '';
    
    demoData.maszyny.forEach(m => {
        const card = document.createElement('div');
        const statusClass = m.status === 'awaria' ? 'danger' : m.status === 'obsługa' || m.status === 'przegląd' ? 'warning' : 'sprawna';
        
        card.className = `machine-card ${statusClass}`;
        
        const statusBadge = {
            'sprawna': '<span class="badge badge-done">SPRAWNA</span>',
            'obsługa': '<span class="badge badge-progress">OBSŁUGA</span>',
            'awaria': '<span class="badge badge-rejected">AWARIA</span>',
            'przegląd': '<span class="badge badge-progress">PRZEGLĄD</span>'
        }[m.status];
        
        card.innerHTML = `
            <div class="machine-header">
                <span class="machine-id">${m.id}</span>
                ${statusBadge}
            </div>
            <div class="machine-name">${m.nazwa}</div>
            <div class="machine-meta">
                <i class="fas fa-map-marker-alt"></i> ${m.lokalizacja}<br>
                <i class="fas fa-cog"></i> ${m.typ}<br>
                <i class="fas fa-calendar"></i> Rok prod.: ${m.rok}
            </div>
            <div class="machine-stats">
                <div class="stat">
                    <div class="stat-value">${m.zgloszenia}</div>
                    <div class="stat-label">Zgłoszeń</div>
                </div>
                <div class="stat">
                    <div class="stat-value">2026</div>
                    <div class="stat-label">Ostatni przegląd</div>
                </div>
            </div>
            <button class="btn btn-block btn-outline mt-2" onclick="showMachineDetails('${m.id}')">
                <i class="fas fa-history"></i> Historia zgłoszeń
            </button>
        `;
        
        grid.appendChild(card);
    });
}

function showMachineDetails(machineId) {
    const machineZgloszenia = zgloszeniaData.filter(z => z.maszyna === machineId);
    alert(`Maszyna ${machineId} ma ${machineZgloszenia.length} zgłoszeń w historii.\n\nOstatnie 3:\n${machineZgloszenia.slice(0, 3).map(z => `• ${z.nazwaCzesci} (${z.status})`).join('\n')}`);
}

// Zgłoszenia
function loadZgloszenia() {
    renderZgloszeniaTable(zgloszeniaData);
}

function renderZgloszeniaTable(data) {
    const tbody = document.getElementById('zgloszenia-tbody');
    tbody.innerHTML = '';
    
    data.forEach(zgl => {
        const tr = document.createElement('tr');
        
        let priorityClass = 'badge-priority-normalny';
        if (zgl.priorytet === 'krytyczny') priorityClass = 'badge-priority-critical';
        else if (zgl.priorytet === 'pilny') priorityClass = 'badge-priority-pilny';
        
        let statusClass = 'badge-new';
        if (zgl.status.includes('Wydanie')) statusClass = 'badge-done';
        else if (zgl.status.includes('Zamówienie')) statusClass = 'badge-order';
        else if (zgl.status.includes('realizacji')) statusClass = 'badge-progress';
        else if (zgl.status.includes('Odrzucone')) statusClass = 'badge-rejected';
        
        tr.innerHTML = `
            <td><strong>${zgl.id}</strong></td>
            <td>${zgl.dataZgloszenia}</td>
            <td>${zgl.serwisant}</td>
            <td>${zgl.maszyna}</td>
            <td>
                ${zgl.nazwaCzesci}<br>
                <small class="text-gray">${zgl.indeks || 'Brak indeksu'}</small>
            </td>
            <td>${zgl.ilosc}</td>
            <td><span class="badge ${priorityClass}">${zgl.priorytet.toUpperCase()}</span></td>
            <td><span class="badge ${statusClass}">${zgl.status}</span></td>
            <td>
                <button onclick="showDetails('${zgl.id}')" class="btn btn-sm btn-primary">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
}

function filterZgloszenia() {
    const statusFilter = document.getElementById('filter-status').value;
    const searchFilter = document.getElementById('filter-search').value.toLowerCase();
    
    let filtered = zgloszeniaData;
    
    if (statusFilter) {
        filtered = filtered.filter(z => z.status === statusFilter);
    }
    
    if (searchFilter) {
        filtered = filtered.filter(z => 
            z.id.toLowerCase().includes(searchFilter) ||
            z.nazwaCzesci.toLowerCase().includes(searchFilter) ||
            z.maszyna.toLowerCase().includes(searchFilter) ||
            (z.indeks && z.indeks.toLowerCase().includes(searchFilter))
        );
    }
    
    renderZgloszeniaTable(filtered);
}

// Nowe zgłoszenie
function submitZgloszenie(e) {
    e.preventDefault();
    
    const maszynaSelect = document.getElementById('zgl-maszyna');
    const maszynaText = maszynaSelect.options[maszynaSelect.selectedIndex].text;
    
    const zgloszenie = {
        id: 'ZGL-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        dataZgloszenia: new Date().toLocaleString('pl-PL'),
        serwisant: document.getElementById('zgl-serwisant').value,
        maszyna: document.getElementById('zgl-maszyna').value,
        nazwaCzesci: document.getElementById('zgl-nazwa').value,
        indeks: document.getElementById('zgl-indeks').value,
        ilosc: parseInt(document.getElementById('zgl-ilosc').value),
        priorytet: document.getElementById('zgl-priorytet').value,
        uwagi: document.getElementById('zgl-uwagi').value,
        status: 'Nowe - Oczekuje na akceptację',
        decyzja: '',
        typDokumentu: '',
        numerDokumentu: ''
    };
    
    zgloszeniaData.unshift(zgloszenie);
    
    // Symulacja wysłania emaila do kierownika
    console.log('Email do kierownika: Nowe zgłoszenie ' + zgloszenie.id);
    
    alert(`✅ Zgłoszenie ${zgloszenie.id} zostało utworzone!\n\nWysłano do akceptacji kierownikowi UR.`);
    
    document.getElementById('form-zgloszenie').reset();
    document.getElementById('zgl-serwisant').value = currentUser.imie;
    
    showView('zgloszenia');
}

// Szczegóły modal
function showDetails(id) {
    const zgl = zgloszeniaData.find(z => z.id === id);
    if (!zgl) return;
    
    document.getElementById('modal-id').textContent = zgl.id;
    
    const body = document.getElementById('modal-body');
    
    let timelineHtml = `
        <div class="timeline">
            <div class="timeline-item">
                <div class="timeline-time">${zgl.dataZgloszenia}</div>
                <div class="timeline-content">
                    <strong>📝 Zgłoszenie utworzone</strong><br>
                    Przez: ${zgl.serwisant}<br>
                    Maszyna: ${zgl.maszyna}<br>
                    Priorytet: <span class="badge badge-priority-${zgl.priorytet}">${zgl.priorytet}</span>
                </div>
            </div>
    `;
    
    if (zgl.decyzja) {
        const decyzjaIcon = zgl.decyzja === 'zaakceptowane' ? '✅' : '❌';
        const decyzjaText = zgl.decyzja === 'zaakceptowane' ? 'Zaakceptowane' : 'Odrzucone';
        
        timelineHtml += `
            <div class="timeline-item">
                <div class="timeline-time">${zgl.dataDecyzji || '22.02.2026 12:00'}</div>
                <div class="timeline-content">
                    <strong>${decyzjaIcon} ${decyzjaText} przez Kierownika</strong><br>
                    ${zgl.typDokumentu ? `Dokument: <strong>${zgl.numerDokumentu}</strong> (${zgl.typDokumentu})` : 'Bez generowania dokumentu'}
                </div>
            </div>
        `;
    }
    
    if (zgl.status.includes('Wydanie') || zgl.status.includes('Zamówienie')) {
        timelineHtml += `
            <div class="timeline-item">
                <div class="timeline-time">22.02.2026 15:00</div>
                <div class="timeline-content">
                    <strong>📦 ${zgl.status}</strong><br>
                    ${zgl.typDokumentu === 'RW' ? 'Części wydane z magazynu' : 'Zamówienie wysłane do dostawcy'}
                </div>
            </div>
        `;
    }
    
    timelineHtml += '</div>';
    
    timelineHtml += `
        <div class="form-section mt-2">
            <h4>Szczegóły techniczne</h4>
            <p><strong>Nazwa części:</strong> ${zgl.nazwaCzesci}</p>
            <p><strong>Indeks magazynowy:</strong> ${zgl.indeks || 'Nie podano'}</p>
            <p><strong>Ilość:</strong> ${zgl.ilosc} szt.</p>
            <p><strong>Maszyna:</strong> ${zgl.maszyna}</p>
            <p><strong>Status:</strong> ${zgl.status}</p>
            ${zgl.uwagi ? `<p><strong>Uzasadnienie:</strong><br>${zgl.uwagi}</p>` : ''}
        </div>
    `;
    
    body.innerHTML = timelineHtml;
    
    // Przyciski dla kierownika
    const footer = document.getElementById('modal-actions');
    if (currentRole === 'kierownik' && zgl.status === 'Nowe - Oczekuje na akceptację') {
        footer.innerHTML = `
            <button onclick="procesujZgloszenie('${zgl.id}', 'RW')" class="btn btn-success">
                <i class="fas fa-check"></i> Akceptuj (RW - jest na magazynie)
            </button>
            <button onclick="procesujZgloszenie('${zgl.id}', 'ZZ')" class="btn btn-warning">
                <i class="fas fa-shopping-cart"></i> Akceptuj (ZZ - zamówienie)
            </button>
            <button onclick="odrzucZgloszenie('${zgl.id}')" class="btn btn-danger">
                <i class="fas fa-times"></i> Odrzuć
            </button>
        `;
    } else if (currentRole === 'kierownik') {
        footer.innerHTML = `<span class="text-gray">Zgłoszenie zostało już przetworzone (${zgl.decyzja})</span>`;
    } else {
        footer.innerHTML = '';
    }
    
    document.getElementById('modal-szczegoly').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal-szczegoly').classList.add('hidden');
}

function procesujZgloszenie(id, typ) {
    const zgl = zgloszeniaData.find(z => z.id === id);
    if (!zgl) return;
    
    const numer = `${typ}/2026/02/${Math.floor(Math.random() * 1000)}`;
    
    zgl.decyzja = 'zaakceptowane';
    zgl.typDokumentu = typ;
    zgl.numerDokumentu = numer;
    zgl.dataDecyzji = new Date().toLocaleString('pl-PL');
    zgl.status = typ === 'RW' ? 'Wydanie z magazynu' : 'Zamówienie do dostawcy';
    
    alert(`✅ Zgłoszenie ${id} zaakceptowane!\n\nWygenerowano dokument: ${numer}\n\n${typ === 'RW' ? 'Powiadomiono magazyn o wydaniu.' : 'Wysłano zamówienie do dostawcy.'}`);
    
    closeModal();
    loadZgloszenia();
    loadDashboard();
}

function odrzucZgloszenie(id) {
    const powod = prompt('Podaj powód odrzucenia (opcjonalnie):');
    if (powod === null) return; // Anulowano
    
    const zgl = zgloszeniaData.find(z => z.id === id);
    if (zgl) {
        zgl.decyzja = 'odrzucone';
        zgl.status = 'Odrzucone przez kierownika';
        zgl.dataDecyzji = new Date().toLocaleString('pl-PL');
        zgl.uwagi = (zgl.uwagi || '') + '\nPowód odrzucenia: ' + (powod || 'Nie podano');
        
        alert(`❌ Zgłoszenie ${id} odrzucone.`);
        closeModal();
        loadZgloszenia();
    }
}

// Dashboard
function loadDashboard() {
    const nowe = zgloszeniaData.filter(z => z.status.includes('Nowe')).length;
    const realizacja = zgloszeniaData.filter(z => z.status.includes('realizacji')).length;
    const zakonczone = zgloszeniaData.filter(z => z.status.includes('Wydanie') || z.status.includes('Zamówienie') || z.status.includes('Odrzucone')).length;
    const krytyczne = zgloszeniaData.filter(z => (z.priorytet === 'krytyczny' || z.priorytet === 'pilny') && !z.status.includes('Wydanie') && !z.status.includes('Odrzucone')).length;
    
    document.getElementById('stat-new').textContent = nowe;
    document.getElementById('stat-progress').textContent = realizacja;
    document.getElementById('stat-done').textContent = zakonczone;
    document.getElementById('stat-critical').textContent = krytyczne;
    
    // Wykres
    const ctx = document.getElementById('chart-zgloszenia');
    if (ctx) {
        // Usuń stary wykres jeśli istnieje
        if (window.myChart) {
            window.myChart.destroy();
        }
        
        window.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['15.02', '17.02', '19.02', '21.02', '22.02'],
                datasets: [{
                    label: 'Zgłoszenia',
                    data: [3, 5, 4, 6, zgloszeniaData.length],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Top maszyny
    const maszynyStats = {};
    zgloszeniaData.forEach(z => {
        maszynyStats[z.maszyna] = (maszynyStats[z.maszyna] || 0) + 1;
    });
    
    const sorted = Object.entries(maszynyStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const topContainer = document.getElementById('top-machines');
    if (topContainer) {
        topContainer.innerHTML = sorted.map(([maszyna, count]) => {
            const m = demoData.maszyny.find(x => x.id === maszyna);
            return `
                <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e2e8f0;">
                    <span>${m ? m.nazwa : maszyna}</span>
                    <strong>${count} zgłoszeń</strong>
                </div>
            `;
        }).join('');
    }
}