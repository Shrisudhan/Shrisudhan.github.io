// Shared publication cards for the homepage and complete publication list.
function renderPublications(pubs, { highlight = true, groupByYear = false } = {}) {
    const container = document.getElementById('publications-container');
    const orderedPubs = groupByYear ? [...pubs].sort((a, b) => Number(b.year) - Number(a.year)) : pubs;
    let previousYear = null;
    container.innerHTML = orderedPubs.map(pub => {
        const yearHeading = groupByYear && pub.year !== previousYear
            ? `<h2 class="publication-year" id="year-${pub.year}">${pub.year}</h2>` : '';
        previousYear = pub.year;
        const links = pub.links || [];
        const mediaHTML = pub.media && pub.media.src ? (pub.media.type === 'video'
            ? `<video src="${pub.media.src}" autoplay muted loop playsinline></video>`
            : `<img src="${pub.media.src}" alt="Paper thumbnail">`)
            : '<div class="pub-media-placeholder" aria-hidden="true"></div>';
        const badgesHTML = (pub.badges || []).map(badge =>
            `<span class="pub-badge">${badge.text.includes('Highlight') ? '⭐ ' : ''}${badge.text}</span>`
        ).join(' ');
        const authorsHTML = pub.authors.map(author =>
            author.includes('Shrisudhan Govindarajan')
                ? `<a class="author me" href="https://shrisudhan.github.io">${author}</a>`
                : `<span class="author">${author}</span>`
        ).join(', ');
        const linksHTML = links.map(link =>
            `<a href="${link.url}" class="pub-link">${link.label}</a>`
        ).join('\n');
        const titleHTML = `<a href="${links[0]?.url || `publications.html#${pub.id}`}">${pub.title}</a>`;
        const citationHTML = pub.bibtex ? `
            <details class="pub-link">
                <summary>Cite</summary>
                <pre>${pub.bibtex}</pre>
            </details>` : '';
        return `
            ${yearHeading}
            <div id="${pub.id}" class="publication ${highlight && pub.highlightOnIndex ? 'highlighted-publication' : ''}">
                ${mediaHTML}
                <div class="pub-info">
                    <p><strong>${titleHTML}</strong><br>
                        ${authorsHTML}<br>
                        <span class="conference">${[pub.venue, pub.year, pub.location].filter(Boolean).join(' &middot; ')}</span>
                        ${badgesHTML}
                    </p>
                    ${pub.abstract ? `<p class="pub-abstract">${pub.abstract}</p>` : ''}
                    <div class="pub-links">${linksHTML}${citationHTML}</div>
                </div>
            </div>`;
    }).join('');
}
