
const oeuvres = [
    {
        titre: "L'intelligence artificielle",
        annee: 2022,
        salle: "Technologie"
    },
    {
        titre: "Les voitures électriques",
        annee: 2010,
        salle: "Transport"
    },
    {
        titre: "Les progrès médicaux",
        annee: 2030,
        salle: "Santé"
    },
    {
        titre: "Les nouvelles énergies",
        annee: 2040,
        salle: "Environnement"
    }
];

function couleurSalle(salle) {
    if (salle === "Technologie") return "#8b5cf6";
    if (salle === "Transport") return "#3b82f6";
    if (salle === "Santé") return "#22c55e";
    if (salle === "Environnement") return "#eab308";

    return "#ffffff";
}

function afficherFrise(conteneur) {

    const periodes = [
        { debut: 2006, fin: 2015 },
        { debut: 2016, fin: 2025 },
        { debut: 2026, fin: 2035 },
        { debut: 2036, fin: 2046 }
    ];

    conteneur.innerHTML = `
        <section class="frise">
            <h2>Notre histoire, de 2006 à 2046</h2>

            <div class="frise-ligne">
                ${periodes.map(periode => `
                    <div class="frise-periode">
                        <h3>${periode.debut} - ${periode.fin}</h3>

                        ${oeuvres
                            .filter(oeuvre =>
                                oeuvre.annee >= periode.debut &&
                                oeuvre.annee <= periode.fin
                            )
                            .map(oeuvre => `
                                <div class="frise-oeuvre" onclick="afficherOeuvre('${oeuvre.titre}', ${oeuvre.annee}, '${oeuvre.salle}')">
                                    <div class="frise-point" style="background-color: ${couleurSalle(oeuvre.salle)}"></div>
                                    <h4>${oeuvre.annee} - ${oeuvre.titre}</h4>
                                    <p>Salle : ${oeuvre.salle}</p>
                                </div>
                            `).join("")}
                    </div>
                `).join("")}
            </div>
        </section>
    `;
}
function afficherOeuvre(titre, annee, salle) {
    alert(
        "Œuvre : " + titre +
        "\nAnnée : " + annee +
        "\nSalle : " + salle
    );
}