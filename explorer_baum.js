        // ---- Explorer als Ordnerbaum (Pfade wie "Videokurs/Webentwicklung und Coding") ----
        function explorerTree(tools) {
            const root = { name: '', path: '', kinder: new Map(), dateien: [], summe: 0 };
            tools.forEach(tool => {
                const teile = String(tool.path || tool.category || '').split('/').filter(Boolean);
                let knoten = root;
                knoten.summe++;
                let pfad = '';
                teile.forEach(teil => {
                    pfad = pfad ? `${pfad}/${teil}` : teil;
                    if (!knoten.kinder.has(teil)) knoten.kinder.set(teil, { name: teil, path: pfad, kinder: new Map(), dateien: [], summe: 0 });
                    knoten = knoten.kinder.get(teil);
                    knoten.summe++;
                });
                knoten.dateien.push(tool);
            });
            return root;
        }
        function explorerNode(root, path) {
            let knoten = root;
            for (const teil of String(path || '').split('/').filter(Boolean)) {
                knoten = knoten.kinder.get(teil);
                if (!knoten) return root;
            }
            return knoten;
        }
        const FOLDER_ICON = { 'Videokurs': 'fa-circle-play', 'Übungen': 'fa-pen-ruler', 'Selbsttest': 'fa-square-check', 'Handbücher': 'fa-book', 'Prompts': 'fa-lightbulb', 'Templates': 'fa-table-columns', 'E-Books': 'fa-book-open', 'Werkzeuge': 'fa-screwdriver-wrench', 'Kursseiten': 'fa-graduation-cap' };
        const folderIcon = path => FOLDER_ICON[String(path).split('/')[0]] || 'fa-folder';

        function explorerMarkup() {
            const explorer = getExplorer();
            const ALL = 'All Modules';
            let activePath = explorer?.category && explorer.category !== ALL ? explorer.category : '';
            const flat = activePath === '*';
            if (flat) activePath = '';
            const activeView = explorer?.view || 'grid';
            const query = (explorer?.query || '').toLowerCase().trim();
            const explorerTools = [...orbitronTools, ...FILE_MANAGER_INDEX];
            const root = explorerTree(explorerTools);
            const node = explorerNode(root, activePath);
            const treffer = tool => !query || `${tool.name} ${tool.description} ${tool.path || tool.category} ${tool.fileType || ''}`.toLowerCase().includes(query);
            const unter = (tool, prefix) => !prefix || String(tool.path || tool.category).split('/').slice(0, prefix.split('/').length).join('/') === prefix;
            // Dateien: ohne Suche nur der aktuelle Ordner (wie im Dateimanager), mit Suche oder "Alle Dateien" alles darunter
            const visibleTools = (query || flat) ? explorerTools.filter(tool => unter(tool, activePath) && treffer(tool)) : node.dateien;
            const folders = (query || flat) ? [] : [...node.kinder.values()];
            const viewButton = (view, icon, label) => `<button class="view-button ${activeView === view ? 'active' : ''}" data-view="${view}" title="${label}" aria-label="${label}"><i class="${icon}"></i></button>`;
            // Seitenleiste: Baum mit Zählern, aktiver Pfad aufgeklappt
            const open = new Set(explorer?.open || []);
            const aufgeklappt = path => open.has(path) || activePath === path || activePath.startsWith(path + '/');
            const treeHtml = (n, tiefe) => [...n.kinder.values()].map(k => {
                const hat = k.kinder.size > 0, auf = hat && aufgeklappt(k.path), aktiv = !flat && activePath === k.path;
                return `<div class="tree-row"><button class="folder-button ${aktiv ? 'active' : ''}" style="padding-left:${10 + tiefe * 16}px" data-folder="${escapeHtml(k.path)}" title="${escapeHtml(k.path)}">`
                    + `${hat ? `<span class="tree-toggle" data-toggle="${escapeHtml(k.path)}" role="button" aria-label="${auf ? 'Zuklappen' : 'Aufklappen'}"><i class="fa-solid ${auf ? 'fa-chevron-down' : 'fa-chevron-right'}"></i></span>` : '<span class="tree-toggle"></span>'}`
                    + `<i class="fa-solid ${aktiv || auf ? 'fa-folder-open' : (tiefe ? 'fa-folder' : folderIcon(k.path))}"></i><span class="tree-name">${escapeHtml(k.name)}</span><small class="tree-count">${k.summe}</small></button></div>`
                    + (auf ? treeHtml(k, tiefe + 1) : '');
            }).join('');
            // Breadcrumb mit klickbaren Segmenten
            const segs = activePath ? activePath.split('/') : [];
            const crumbs = [`<button class="crumb" data-folder="${ALL}">KI-KURS</button>`].concat(segs.map((s, i) => `<button class="crumb" data-folder="${escapeHtml(segs.slice(0, i + 1).join('/'))}">${escapeHtml(s)}</button>`)).join('<span class="crumb-sep">/</span>');
            const pathLabel = flat ? 'Alle Dateien' : '';
            const thumbOrIcon = tool => tool.thumb ? `<img class="thumb-ic" src="${escapeHtml(tool.thumb)}" alt="" loading="lazy">` : `<i class="${iconFor(tool.icon)}"></i>`;
            const folderCards = folders.map(f => `
                <button class="file-card folder-card" data-folder="${escapeHtml(f.path)}" title="${escapeHtml(f.name)}">
                    <span class="file-card-icon"><i class="fa-solid ${folderIcon(f.path) === 'fa-folder' ? 'fa-folder' : folderIcon(f.path)}"></i></span>
                    <span class="file-card-name">${escapeHtml(f.name)}</span>
                    <span class="file-card-meta">${f.summe} ${f.summe === 1 ? 'Eintrag' : 'Einträge'}${f.kinder.size ? ` · ${f.kinder.size} Ordner` : ''}</span>
                </button>`).join('');
            const gridContent = folderCards + visibleTools.map(tool => `
                <button class="file-card" data-tool="${tool.id}" title="Open ${escapeHtml(tool.name)}">
                    <span class="file-card-pin ${isPinned(tool.id) ? 'pinned' : ''}" data-pin="${tool.id}" title="${isPinned(tool.id) ? 'Unpin from tray' : 'Pin to tray'}"><i class="fa-solid fa-thumbtack"></i></span>
                    <span class="file-card-icon">${thumbOrIcon(tool)}</span>
                    <span class="file-card-name">${escapeHtml(tool.name)}</span>
                    <span class="file-card-meta">${escapeHtml(tool.fileType ? tool.fileType + ' · ' : '')}${escapeHtml(tool.description)}</span>
                </button>`).join('');
            const listContent = folders.map(f => `
                <button class="file-list-item" data-folder="${escapeHtml(f.path)}" title="${escapeHtml(f.name)}">
                    <span class="file-list-icon"><i class="fa-solid ${folderIcon(f.path)}"></i></span>
                    <span class="file-list-name">${escapeHtml(f.name)}</span>
                    <span class="file-list-description">${f.summe} ${f.summe === 1 ? 'Eintrag' : 'Einträge'}</span>
                    <span class="file-list-category">Ordner</span>
                    <span class="file-list-open"><i class="fa-solid fa-chevron-right"></i></span>
                </button>`).join('') + visibleTools.map(tool => `
                <button class="file-list-item" data-tool="${tool.id}" title="Open ${escapeHtml(tool.name)}">
                    <span class="file-list-icon">${thumbOrIcon(tool)}</span>
                    <span class="file-list-name">${escapeHtml(tool.name)}</span>
                    <span class="file-list-description">${escapeHtml(tool.description)}</span>
                    <span class="file-list-category">${escapeHtml(tool.category)}</span>
                    <span class="file-list-open"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                </button>`).join('');
            const sort = explorer?.sort || { key: 'name', dir: 1 };
            const sortedTools = [...visibleTools].sort((a, b) => sort.dir * (String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), 'de', { numeric: true }) || a.name.localeCompare(b.name, 'de', { numeric: true })));
            const sortHead = (key, label) => `<th data-sort="${key}" role="button" tabindex="0" style="cursor:pointer" aria-sort="${sort.key === key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}">${label}${sort.key === key ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}</th>`;
            const tableContent = folders.map(f => `
                <tr data-folder="${escapeHtml(f.path)}" title="${escapeHtml(f.name)}">
                    <td><span class="explorer-table-icon"><i class="fa-solid ${folderIcon(f.path)}"></i></span></td>
                    <td><span class="explorer-table-name">${escapeHtml(f.name)}</span></td>
                    <td>${f.summe} ${f.summe === 1 ? 'Eintrag' : 'Einträge'}</td>
                    <td><span class="explorer-table-category">Ordner</span></td>
                    <td><i class="fa-solid fa-chevron-right"></i></td>
                </tr>`).join('') + sortedTools.map(tool => `
                <tr data-tool="${tool.id}" title="Open ${escapeHtml(tool.name)}">
                    <td><span class="explorer-table-icon">${thumbOrIcon(tool)}</span></td>
                    <td><span class="explorer-table-name">${escapeHtml(tool.name)}</span></td>
                    <td>${escapeHtml(tool.description)}</td>
                    <td><span class="explorer-table-category">${escapeHtml(tool.path || tool.category)}</span></td>
                    <td><i class="fa-solid fa-arrow-up-right-from-square"></i></td>
                </tr>`).join('');
            const leer = !visibleTools.length && !folders.length;
            const viewContent = !leer
                ? activeView === 'list'
                    ? `<div class="file-list">${listContent}</div>`
                    : activeView === 'table'
                        ? `<div class="explorer-table-wrap"><table class="explorer-table"><thead><tr><th></th>${sortHead('name', 'Name')}${sortHead('description', 'Beschreibung')}${sortHead('path', 'Ordner')}<th></th></tr></thead><tbody>${tableContent}</tbody></table></div>`
                        : `<div class="explorer-grid">${gridContent}</div>`
                : '<div class="empty-state"><i class="fa-solid fa-magnifying-glass mr-2"></i>Nichts gefunden in diesem Ordner.</div>';
            const zaehler = `${folders.length ? folders.length + ' Ordner, ' : ''}${visibleTools.length} ${visibleTools.length === 1 ? 'Eintrag' : 'Einträge'}`;
            return `
                <div class="explorer-layout">
                    <aside class="explorer-sidebar">
                        <h2>Ordner</h2>
                        <button class="folder-button ${!activePath && !flat ? 'active' : ''}" data-folder="${ALL}"><i class="fa-solid fa-house"></i><span class="tree-name">Start</span><small class="tree-count">${root.summe}</small></button>
                        <button class="folder-button ${flat ? 'active' : ''}" data-folder="*"><i class="fa-solid fa-layer-group"></i><span class="tree-name">Alle Dateien</span><small class="tree-count">${root.summe}</small></button>
                        ${treeHtml(root, 0)}
                    </aside>
                    <section class="explorer-content">
                        <div class="explorer-toolbar">
                            <div class="explorer-path"><i class="fa-solid fa-chevron-right mr-2 brand-accent"></i>${flat ? 'KI-KURS<span class="crumb-sep">/</span>Alle Dateien' : crumbs}<small class="crumb-count">${zaehler}</small></div>
                            <div class="explorer-view-controls" aria-label="Explorer view">
                                ${viewButton('grid', 'fa-solid fa-table-cells-large', 'Grid view')}
                                ${viewButton('list', 'fa-solid fa-list', 'List view')}
                                ${viewButton('table', 'fa-solid fa-table', 'Table view')}
                                <button class="view-button" data-explorer-light-toggle title="${isExplorerLight() ? 'Switch to dark mode' : 'Switch to light mode'}" aria-label="Toggle Explorer light mode"><i class="fa-solid ${isExplorerLight() ? 'fa-moon' : 'fa-sun'}"></i></button>
                            </div>
                            <input class="explorer-search" id="explorerSearch" value="${escapeHtml(explorer?.query || '')}" placeholder="In diesem Ordner suchen ..." aria-label="Suchen">
                        </div>
                        ${viewContent}
                    </section>
                </div>
            `;
        }
