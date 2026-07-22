function handleAuth() {
    const u = document.getElementById('input-user').value.trim();
    const p = document.getElementById('input-pass').value.trim();
    const errorLabel = document.getElementById('error-lbl');

    if (u === 'admin' && p === '12345') {
        errorLabel.style.display = 'none';
        document.getElementById('auth-panel').style.display = 'none';
        document.getElementById('visual-panel').style.display = 'none';
        document.getElementById('dashboard-panel').style.display = 'flex';
        
        if (typeof renderDashboardMiembros === 'function') {
            renderDashboardMiembros();
        }
    } else {
        errorLabel.style.display = 'block';
    }
}

function handleLogout() {
    document.getElementById('dashboard-panel').style.display = 'none';
    document.getElementById('auth-panel').style.display = 'flex';
    document.getElementById('visual-panel').style.display = 'flex';
    document.getElementById('input-user').value = '';
    document.getElementById('input-pass').value = '';
    document.getElementById('error-lbl').style.display = 'none';
}