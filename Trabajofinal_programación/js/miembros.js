const miembros = [
    {"id": 1, "nombre": "Angie Jhojana Scheleguel Montoya", "estado": "Inactivo", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 2, "nombre": "Martha Lucia Moncada Bolivar", "estado": "Proceso", "grupo": "Mujeres", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 3, "nombre": "Claudia Zapata", "estado": "Asistente", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 4, "nombre": "María Yolanda Mira Yepes", "estado": "Proceso", "grupo": "Infantil", "progreso": 50, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 5, "nombre": "Mónica María Céspedes Monroy", "estado": "Inactivo", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 6, "nombre": "Julio Ochoa González", "estado": "Inactivo", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 7, "nombre": "Miguelángel Sánchez Santa", "estado": "Proceso", "grupo": "Alabanza", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 8, "nombre": "Paulina Céspedes Monroy", "estado": "Inactivo", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 9, "nombre": "Diana Alexandra Muñoz Ramirez", "estado": "Proceso", "grupo": "Mujeres", "progreso": 25, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 10, "nombre": "Jeiner Cardenas Rubiano", "estado": "Inactivo", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 11, "nombre": "Kenny Lewis Anaya Muñoz", "estado": "Proceso", "grupo": "Comunicaciones", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 12, "nombre": "Pablo Emilia Muñoz", "estado": "Proceso", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 13, "nombre": "Juan David Pulgaín Castrillón", "estado": "Proceso", "grupo": "Hombres", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 14, "nombre": "Diana Patricia Calderón Arias", "estado": "Proceso", "grupo": "Mujeres", "progreso": 62, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": true, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 15, "nombre": "Laura Cristina Ortiz Ortiz", "estado": "Inactivo", "grupo": "No", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 16, "nombre": "Yesica María Cardona Osuna", "estado": "Proceso", "grupo": "Mujeres", "progreso": 62, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": true, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 17, "nombre": "Eddy Santiago García Correal", "estado": "Proceso", "grupo": "Hombres", "progreso": 75, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": true, "Jardín 3": false, "EBM": true, "ENDOS": false}},
    {"id": 18, "nombre": "María Yolanda Mira Yepes", "estado": "Proceso", "grupo": "Infantil", "progreso": 50, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 19, "nombre": "Lady Diana Posada", "estado": "Proceso", "grupo": "Infantil", "progreso": 50, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 20, "nombre": "Ofelia Virguez Córdoba", "estado": "Proceso", "grupo": "No", "progreso": 25, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 21, "nombre": "Linden Jair Palacio Ortiz", "estado": "Proceso", "grupo": "Hombres", "progreso": 87, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": true, "Jardín 3": false, "EBM": true, "ENDOS": true}},
    {"id": 22, "nombre": "Erika Franco Gómez", "estado": "Inactivo", "grupo": "No", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 23, "nombre": "Sindy Tatiana Gil Urrego", "estado": "Proceso", "grupo": "No", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 24, "nombre": "Héctor Gabriel Toro Arango", "estado": "Proceso", "grupo": "No", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 25, "nombre": "Javier Arturo Agudelo Gómez", "estado": "Proceso", "grupo": "Alabanza", "progreso": 50, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": true, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 26, "nombre": "Cristian Muñoz", "estado": "Proceso", "grupo": "Misiones", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 27, "nombre": "Martha Muñoz", "estado": "Proceso", "grupo": "Misiones", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 28, "nombre": "Jhon Ferney Atehortua", "estado": "Proceso", "grupo": "No", "progreso": 12, "ext": "png", "procesos": {"Bautizado": true, "Membresía": false, "Semillero Ministerial": false, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 29, "nombre": "Miguelángel Sánchez Santa", "estado": "Proceso", "grupo": "Alabanza", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 30, "nombre": "Susana Rios Mazo", "estado": "Proceso", "grupo": "Alabanza", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 31, "nombre": "Angelica Giraldo Mazo", "estado": "Proceso", "grupo": "Alabanza", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 32, "nombre": "Luz Aida Cano Palacio", "estado": "Proceso", "grupo": "Mujeres", "progreso": 50, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": true, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 33, "nombre": "Joel de Jesús Lujan Sánchez", "estado": "Proceso", "grupo": "Misiones", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 34, "nombre": "Cristian Alejandro Patiño López", "estado": "Proceso", "grupo": "Misiones", "progreso": 37, "ext": "png", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 35, "nombre": "Blanca Edilma Restrepo Cano", "estado": "Proceso", "grupo": "Comunicaciones", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 36, "nombre": "Johany Villa Ortiz", "estado": "Proceso", "grupo": "Comunicaciones", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 37, "nombre": "Paola Andrea García Cardona", "estado": "Proceso", "grupo": "Misiones", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 38, "nombre": "Mary Galvis", "estado": "Proceso", "grupo": "Mujeres", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 39, "nombre": "Sergio Lozano", "estado": "Proceso", "grupo": "Alabanza", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 40, "nombre": "Clara Maria Cano Cano", "estado": "Proceso", "grupo": "No", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 41, "nombre": "Ruby Alba Arias Marín", "estado": "Proceso", "grupo": "Mujeres", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 42, "nombre": "Gabriel Jaime Pulgarín Ruiz", "estado": "Proceso", "grupo": "Hombres", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 43, "nombre": "María Acevedo", "estado": "Proceso", "grupo": "Mujeres", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 44, "nombre": "Martha Ligia Mira Yepes", "estado": "Proceso", "grupo": "Infantil", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}},
    {"id": 45, "nombre": "Yonis Alfonso Pereira Martinez", "estado": "Proceso", "grupo": "No", "progreso": 37, "ext": "jpeg", "procesos": {"Bautizado": true, "Membresía": true, "Semillero Ministerial": true, "Jardín 1": false, "Jardín 2": false, "Jardín 3": false, "EBM": false, "ENDOS": false}}
];

function renderDashboardMiembros() {
    const target = document.getElementById('members-grid-target');
    if(!target) return;
    
    target.innerHTML = ""; 

    miembros.forEach(m => {
        let bgEst = "rgba(12, 192, 218, 0.15)", txtEst = "#0cc0da";
        if(m.estado === "Asistente") { bgEst = "rgba(141, 198, 63, 0.15)"; txtEst = "#8dc63f"; }
        if(m.estado === "Inactivo") { bgEst = "rgba(199, 63, 35, 0.15)"; txtEst = "#C73F23"; }
        if(m.estado === "Proceso") { bgEst = "rgba(253, 207, 51, 0.2)"; txtEst = "#854224"; }
        
        let procesosHTML = '<div class="procesos-lista-grid">';
        for (const [nombreProc, completado] of Object.entries(m.procesos)) {
            const icono = completado ? '✅' : '❌';
            const estiloTexto = completado ? 'color: var(--negro); font-weight: 600;' : 'color: #cbd5e1; text-decoration: line-through;';
            procesosHTML += `<div class="proc-item" style="${estiloTexto}"><span>${icono}</span> ${nombreProc}</div>`;
        }
        procesosHTML += '</div>';
        
        const fotoRuta = `./img/fotos_miembros/${m.id}.${m.ext}`;
        
        target.innerHTML += `
            <div class="card-member" style="border-top: 4px solid ${txtEst}; min-height: 480px;">
                <div style="width: 90px; height: 90px; margin: 0 auto 15px auto; border-radius: 50%; overflow: hidden; border: 3px solid ${txtEst}; display: flex; align-items: center; justify-content: center; background: #f8fafc;">
                    <img src="${fotoRuta}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.style.display='none'; this.parentElement.nextElementSibling.style.display='flex';">
                </div>
                <div class="card-member-fallback" style="display:none; width: 90px; height: 90px; margin: 0 auto 15px auto; border-radius: 50%; border: 3px solid ${txtEst}; align-items: center; justify-content: center; font-size: 30px;">👤</div>
                
                <div class="name-txt">${m.nombre}</div>
                <span class="badge-status" style="background:${bgEst}; color:${txtEst};">${m.estado}</span>
                
                <div class="row-data"><span class="row-label">ID Registro:</span><span>#${m.id}</span></div>
                <div class="row-data"><span class="row-label">Ministerio:</span><span>${m.grupo === "No" ? "Ninguno" : m.grupo}</span></div>
                
                <div style="width: 100%; text-align: left; margin-top: 10px; border-top: 1px dashed #e2e8f0; padding-top: 10px;">
                    <span class="row-label" style="font-size: 12px; display: block; margin-bottom: 8px;">Ruta de Procesos:</span>
                    ${procesosHTML}
                </div>
                
                <div class="growth-box">
                    <div class="growth-txt"><span>Progreso Total</span><span>${m.progreso}%</span></div>
                    <div class="bar-bg"><div class="bar-fill" style="width:${m.progreso}%; background:var(--verde)"></div></div>
                </div>
            </div>`;
    });
}