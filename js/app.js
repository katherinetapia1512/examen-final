/* Enciclopedia Culinaria - comportamiento del sitio (jQuery) */
$(function () {
    "use strict";

    const CLAVE = "enciclopediaRecetas";
    const CATEGORIAS = ["Platillos", "Postres", "Bebidas"];
    const REDUCIR_MOVIMIENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alturaNav = () => $("#navbar").outerHeight() || 64;

    /* ---------- Datos: catálogo base + recetas compartidas ---------- */
    function leerCompartidas() {
        try { return JSON.parse(localStorage.getItem(CLAVE)) || []; }
        catch (e) { return []; }
    }

    function lineas(texto, separarComas) {
        texto = (texto || "").toString().trim();
        if (!texto) return [];
        let partes = texto.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        if (partes.length === 1 && separarComas && texto.indexOf(",") > -1) {
            partes = texto.split(",").map(s => s.trim()).filter(Boolean);
        }
        return partes;
    }

    function normalizar(s) {
        return (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }

    function todasLasRecetas() {
        const base = (window.RECETAS || []).map(r => $.extend({ compartida: false }, r));
        const comunidad = leerCompartidas().map((r, i) => ({
            id: "comunidad-" + i,
            nombre: r.nombre || "Receta sin nombre",
            categoria: CATEGORIAS.indexOf(r.categoria) > -1 ? r.categoria : "Platillos",
            region: r.region || "Costa",
            tiempo: r.tiempo || "No especificado",
            porciones: r.porciones || "No especificadas",
            imagen: "images/recetas/comunidad.svg",
            descripcion: "Receta compartida por " + (r.autor || "una persona de la comunidad") + ".",
            ingredientes: lineas(r.ingredientes, true),
            pasos: lineas(r.pasos, false),
            autor: r.autor || "",
            compartida: true
        }));
        return base.concat(comunidad).map(r => {
            r._texto = normalizar([r.nombre, r.descripcion, r.categoria, r.region, r.ingredientes.join(" ")].join(" "));
            return r;
        });
    }

    /* ---------- Menú móvil ---------- */
    $("#btn-menu").on("click", function () {
        $("#nav-menu").stop(true, true).slideToggle(300);
        const abierto = $(this).attr("aria-expanded") === "true";
        $(this).attr({ "aria-expanded": String(!abierto), "aria-label": abierto ? "Abrir menú" : "Cerrar menú" });
    });

    $(window).on("resize", function () {
        if (window.innerWidth > 768) {
            $("#nav-menu").removeAttr("style");
            $("#btn-menu").attr({ "aria-expanded": "false", "aria-label": "Abrir menú" });
        }
    });

    /* ---------- Desplazamiento suave a secciones ---------- */
    function irA(destino) {
        const $d = $(destino);
        if (!$d.length) return false;
        $("html, body").stop(true).animate({ scrollTop: $d.offset().top - alturaNav() }, REDUCIR_MOVIMIENTO ? 0 : 600);
        return true;
    }

    $(document).on("click", "a[href^='#']", function (e) {
        const destino = $(this).attr("href");
        if (destino.length > 1 && irA(destino)) e.preventDefault();
        if ($(this).closest("#nav-menu").length && window.innerWidth <= 768) {
            $("#nav-menu").stop(true, true).slideUp(250);
            $("#btn-menu").attr({ "aria-expanded": "false", "aria-label": "Abrir menú" });
        }
    });

    /* ---------- Banner: transición de imágenes ---------- */
    const $slides = $(".hero .slide");
    const $puntos = $(".slider-dots .dot");
    let actual = 0, temporizador = null, pausado = false;

    function mostrar(nuevo) {
        const total = $slides.length;
        nuevo = (nuevo + total) % total;
        if (nuevo === actual) return;

        const $sale = $slides.eq(actual);
        const $entra = $slides.eq(nuevo);

        $slides.stop(true, true);
        $entra.addClass("is-active").removeAttr("aria-hidden").css("z-index", 2).fadeIn(800);
        $sale.css("z-index", 1).fadeOut(800, function () {
            $sale.removeClass("is-active").attr("aria-hidden", "true");
        });

        $puntos.removeClass("active").removeAttr("aria-current").eq(nuevo).addClass("active").attr("aria-current", "true");
        actual = nuevo;
    }

    function iniciarRotacion() {
        if (REDUCIR_MOVIMIENTO || pausado || temporizador !== null || $slides.length < 2) return;
        temporizador = setInterval(function () { mostrar(actual + 1); }, 6000);
    }
    function detenerRotacion() { clearInterval(temporizador); temporizador = null; }

    if ($slides.length) {
        $slides.hide().not(":first").attr("aria-hidden", "true");
        $slides.eq(0).show().addClass("is-active");

        $("#btn-next").on("click", function () { mostrar(actual + 1); });
        $("#btn-prev").on("click", function () { mostrar(actual - 1); });
        $puntos.on("click", function () { mostrar(Number($(this).attr("data-index"))); });

        $(".hero").on("mouseenter focusin", function () { pausado = true; detenerRotacion(); })
                  .on("mouseleave focusout", function () { pausado = false; iniciarRotacion(); });

        let inicioX = null;
        $(".hero").on("touchstart", function (e) { inicioX = e.originalEvent.touches[0].clientX; })
                  .on("touchend", function (e) {
                      if (inicioX === null) return;
                      const dif = e.originalEvent.changedTouches[0].clientX - inicioX;
                      if (Math.abs(dif) > 50) mostrar(actual + (dif < 0 ? 1 : -1));
                      inicioX = null;
                  });
        iniciarRotacion();
    }

    /* ---------- Botón volver arriba ---------- */
    $(window).on("scroll", function () {
        $("#btn-top").toggleClass("visible", $(this).scrollTop() > 250);
    });
    $("#btn-top").on("click", function () {
        $("html, body").stop(true).animate({ scrollTop: 0 }, REDUCIR_MOVIMIENTO ? 0 : 500);
    });

    /* ---------- Pie de página: datos y suscripción ---------- */
    $("#pie-total").text((window.RECETAS || []).length);
    $("#pie-comunidad").text(leerCompartidas().length);

    $(".suscripcion").on("submit", function (e) {
        e.preventDefault();
        const correo = $.trim($(this).find("input[type=email]").val());
        const $msg = $(this).find(".suscripcion-msg").removeClass("ok error");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
            $msg.addClass("error").text("Escribe un correo válido, por ejemplo tu@correo.com.");
            return;
        }
        $msg.addClass("ok").text("Listo. Te avisaremos cuando publiquemos nuevas recetas.");
        this.reset();
    });

    /* ---------- Modal de receta ---------- */
    const $modal = $("#modal-receta");
    let disparador = null;

    function etiquetas($destino, r) {
        $destino.empty().append($("<span>").addClass("tag tag-" + r.categoria).text(r.categoria),
                                $("<span>").addClass("tag-region").text(r.region));
        if (r.compartida) $destino.append($("<span>").addClass("tag-comunidad").text("Comunidad"));
    }

    function abrirModal(id, $origen) {
        const r = todasLasRecetas().filter(x => x.id === id)[0];
        if (!r || !$modal.length) return;
        disparador = $origen;

        $modal.find(".modal-img img").attr({ src: r.imagen, alt: "Ilustración de " + r.nombre });
        etiquetas($modal.find(".modal-tags"), r);
        $("#modal-titulo").text(r.nombre);
        $modal.find(".modal-desc").text(r.descripcion);

        const datos = [["Tiempo", r.tiempo], ["Porciones", r.porciones], ["Región", r.region]];
        if (r.autor) datos.push(["Autor", r.autor]);
        const $dl = $modal.find(".modal-datos").empty();
        datos.forEach(d => $dl.append($("<div>").append($("<dt>").text(d[0]), $("<dd>").text(d[1]))));

        const $ing = $modal.find(".modal-ing").empty();
        r.ingredientes.forEach(t => $ing.append($("<li>").text(t)));
        const $pasos = $modal.find(".modal-pasos").empty();
        r.pasos.forEach(t => $pasos.append($("<li>").text(t)));

        $modal.find(".modal-contenido").scrollTop(0);
        $("body").addClass("modal-abierto");
        $modal.stop(true, true).css({ display: "flex", opacity: 0 }).animate({ opacity: 1 }, 200);
        $modal.find(".modal-cerrar").trigger("focus");
    }

    function cerrarModal() {
        $modal.stop(true, true).animate({ opacity: 0 }, 160, function () {
            $modal.css("display", "none");
            $("body").removeClass("modal-abierto");
            if (disparador && disparador.length) disparador.trigger("focus");
        });
    }

    $(document).on("click", "[data-abrir]", function () { abrirModal($(this).attr("data-abrir"), $(this)); });
    $modal.on("click", "[data-cerrar]", cerrarModal);
    $(document).on("keydown", function (e) {
        if (!$modal.is(":visible")) return;
        if (e.key === "Escape") { cerrarModal(); return; }
        if (e.key === "Tab") {
            const $f = $modal.find("button, a[href]").filter(":visible");
            const primero = $f.first()[0], ultimo = $f.last()[0];
            if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
            else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
        }
    });

    /* ---------- Buscador de recetas ---------- */
    const $lista = $("#listaRecetas");
    const estado = { q: "", categoria: "", region: "" };

    function crearTarjeta(r) {
        const $btn = $("<button>").attr({ type: "button", "data-abrir": r.id, "aria-label": "Ver la receta de " + r.nombre }).addClass("receta-abrir");
        $btn.append($("<span>").addClass("receta-img").append($("<img>").attr({ src: r.imagen, alt: "", loading: "lazy" })));
        const $tags = $("<span>").addClass("receta-tags");
        etiquetas($tags, r);
        $btn.append($("<span>").addClass("receta-cuerpo").append(
            $tags,
            $("<span>").addClass("receta-titulo").text(r.nombre),
            $("<span>").addClass("receta-desc").text(r.descripcion),
            $("<span>").addClass("receta-datos").append(
                $("<span>").text("Tiempo: " + r.tiempo),
                $("<span>").text("Porciones: " + r.porciones))
        ));
        return $("<article>").addClass("receta-card").append($btn);
    }

    function pintarResultados() {
        const todas = todasLasRecetas();
        const tokens = normalizar(estado.q).split(/\s+/).filter(Boolean);

        const resultado = todas.filter(r =>
            (!estado.categoria || r.categoria === estado.categoria) &&
            (!estado.region || r.region === estado.region) &&
            tokens.every(t => r._texto.indexOf(t) > -1)
        ).sort((a, b) => {
            const na = tokens.some(t => normalizar(a.nombre).indexOf(t) > -1) ? 0 : 1;
            const nb = tokens.some(t => normalizar(b.nombre).indexOf(t) > -1) ? 0 : 1;
            return na - nb;
        });

        $lista.empty();
        const $info = $("#resultado-info").empty();

        if (!resultado.length) {
            $info.text("Sin resultados.");
            $lista.append($("<div>").addClass("vacio").append(
                $("<h3>").text("No encontramos recetas con esa búsqueda"),
                $("<p>").text("Prueba con otro ingrediente, quita algún filtro o comparte tu propia receta."),
                $("<button>").attr("type", "button").addClass("btn btn-rocoto").attr("data-limpiar", "1").text("Ver todas las recetas")
            ));
            return;
        }

        $info.append("Mostrando ", $("<strong>").text(resultado.length), " de " + todas.length + " recetas");
        if (estado.q) $info.append(" para “", $("<strong>").text(estado.q), "”");
        resultado.forEach(r => $lista.append(crearTarjeta(r)));
    }

    function marcarChips() {
        $(".chip[data-filtro]").each(function () {
            $(this).toggleClass("is-on", estado[$(this).attr("data-filtro")] === $(this).attr("data-valor"));
        });
    }

    function actualizarCajaBusqueda() {
        $("#form-buscar").toggleClass("tiene-texto", $("#buscador").val().length > 0);
    }

    function aplicarFiltros(cambios) {
        $.extend(estado, cambios);
        if ("q" in cambios) $("#buscador").val(estado.q);
        marcarChips();
        actualizarCajaBusqueda();
        pintarResultados();
    }

    function actualizarTotales() {
        const todas = todasLasRecetas();
        $(".cat-total").each(function () {
            const c = $(this).attr("data-total");
            const n = todas.filter(r => r.categoria === c).length;
            $(this).text(n + (n === 1 ? " receta" : " recetas"));
        });
    }

    if ($lista.length) {
        $("#buscador").on("input", function () { aplicarFiltros({ q: $(this).val() }); });
        $("#form-buscar").on("submit", function (e) { e.preventDefault(); aplicarFiltros({ q: $("#buscador").val() }); });
        $("#btn-borrar").on("click", function () { aplicarFiltros({ q: "" }); $("#buscador").trigger("focus"); });

        $(".chip[data-filtro]").on("click", function () {
            const cambio = {};
            cambio[$(this).attr("data-filtro")] = $(this).attr("data-valor");
            aplicarFiltros(cambio);
        });

        $lista.on("click", "[data-limpiar]", function () { aplicarFiltros({ q: "", categoria: "", region: "" }); });
        $(".cat-tile").on("click", function () { aplicarFiltros({ categoria: $(this).attr("data-categoria") }); });

        const params = new URLSearchParams(window.location.search);
        const inicial = {};
        if (CATEGORIAS.indexOf(params.get("categoria")) > -1) inicial.categoria = params.get("categoria");
        if (window.REGIONES && window.REGIONES[params.get("region")]) inicial.region = params.get("region");
        if (params.get("q")) inicial.q = params.get("q");
        aplicarFiltros(inicial);
        actualizarTotales();
    }

    /* ---------- Imagen interactiva: el Perú en tres regiones ---------- */
    const $mapa = $("#mapa-svg");
    let regionActiva = "Costa";

    function activarRegion(nombre) {
        const info = window.REGIONES && window.REGIONES[nombre];
        if (!info) return;
        regionActiva = nombre;

        $mapa.addClass("tiene-activa");
        $(".zona").removeClass("is-active").filter("[data-region='" + nombre + "']").addClass("is-active");
        $("#mapa-tabs .chip").each(function () { $(this).toggleClass("is-on", $(this).attr("data-region") === nombre); });

        $("#mp-titulo").text(info.titulo);
        $("#mp-lema").text(info.lema);
        $("#mp-texto").text(info.texto);
        const $ing = $("#mp-ing").empty();
        info.ingredientes.forEach(t => $ing.append($("<li>").text(t)));

        const platos = todasLasRecetas().filter(r => r.region === nombre);
        const $pl = $("#mp-platos").empty();
        platos.forEach(r => $pl.append($("<li>").append($("<button>").attr({ type: "button", "data-abrir": r.id }).text(r.nombre))));
        $("#mp-ver").text("Ver las " + platos.length + " recetas de la " + info.titulo);
    }

    if ($mapa.length) {
        $(".zona").on("mouseenter focus click", function () { activarRegion($(this).attr("data-region")); })
                  .on("keydown", function (e) {
                      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activarRegion($(this).attr("data-region")); }
                  });
        $("#mapa-tabs .chip").on("click", function () { activarRegion($(this).attr("data-region")); });
        $("#mp-ver").on("click", function () { aplicarFiltros({ region: regionActiva, categoria: "", q: "" }); });
        activarRegion(regionActiva);
    }

    /* ---------- Crear receta ---------- */
    $("#formularioReceta").on("submit", function (e) {
        e.preventDefault();
        const receta = {
            autor: $.trim($("#autor").val()),
            nombre: $.trim($("#nombre").val()),
            categoria: $("#categoria").val(),
            ingredientes: $.trim($("#ingredientes").val()),
            pasos: $.trim($("#pasos").val()),
            region: $("#region").val(),
            tiempo: $.trim($("#tiempo").val()),
            porciones: $("#porciones").val()
        };

        const recetas = leerCompartidas();
        recetas.push(receta);
        try { localStorage.setItem(CLAVE, JSON.stringify(recetas)); }
        catch (err) {
            $("#mensaje").text("No pudimos guardar la receta en este navegador. Revisa que el almacenamiento no esté bloqueado.");
            return;
        }

        $("#mensaje").empty().append(
            "¡Tu receta se publicó correctamente! ",
            $("<a>").attr("href", "index.html?q=" + encodeURIComponent(receta.nombre) + "#recetas").text("Verla en el buscador")
        );
        $("#pie-comunidad").text(recetas.length);
        this.reset();
    });
});
