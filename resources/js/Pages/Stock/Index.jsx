{produits.map(p => (
    <tr key={p.id} className="border-b hover:bg-gray-50">
        <td className="p-3 font-bold">{p.nom}</td>
        <td className="p-3">{p.categorie}</td>
        <td className="p-3">
            <span className={`px-2 py-1 rounded text-white ${p.quantite <= p.seuil_alerte ? 'bg-red-500' : 'bg-green-500'}`}>
                {p.quantite}
            </span>
        </td>
        <td className="p-3 text-sm">{p.date_expiration || '---'}</td>
    </tr>
))}