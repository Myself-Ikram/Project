// export const hosturl = 'https://api.ludo24by7.com'

// export const hosturl = 'http://192.168.1.30:6012'
export const hosturl = "https://api.oxygenrealtors.com"

export const COLORS = {
    plot: {
        sold: 'green',
        unsold: '#dfe6e9',
        token: '#fdd835',
        agreement: '#fdd835'
    },
    park: '#2ecc71',
    road: '#636e72',
    other: '#dfe6e9'

}



// Venture SVG
//  <div className="flex-1 p-6 overflow-auto">
//                         <div className="relative border border-gray-300 bg-white rounded-lg shadow-md" style={{ width: 600, height: 600 }}>
//                             <svg width={600} height={600} className="absolute top-0 left-0">
//                                 {plots.map(plot => {
//                                     const pointsString = plot.points.map(p => `${p.x},${p.y}`).join(' ');
//                                     const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
//                                     const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

//                                     {/* text */ }
//                                     const xs = plot.points.map(p => p.x);
//                                     const ys = plot.points.map(p => p.y);
//                                     const width = Math.max(...xs) - Math.min(...xs);
//                                     const height = Math.max(...ys) - Math.min(...ys);
//                                     const rotate = height > width;
//                                     let strokeColor = COLORS.plot.unsold
//                                     if (plot?.type === 'park') {
//                                         strokeColor = COLORS.park
//                                     } else if (plot?.type === 'road') {
//                                         strokeColor = COLORS.road
//                                     } else {
//                                         if (plot?.status === 'unsold') {
//                                             strokeColor = COLORS.plot.unsold
//                                         } else if (plot?.status === 'sold') {
//                                             strokeColor = COLORS.plot.sold
//                                         } else {
//                                             strokeColor = COLORS.plot.agreement
//                                         }
//                                     }
//                                     return (
//                                         <g key={plot.id} style={{ cursor: 'pointer' }} onClick={() => handleElementClick(plot)}>
//                                             <polygon
//                                                 points={pointsString}
//                                                 fill={strokeColor}
//                                                 stroke="#4a5568"
//                                                 strokeWidth={1.5}
//                                                 opacity="0.9"
//                                             />
//                                             <text
//                                                 x={centerX}
//                                                 y={centerY}
//                                                 fontSize={12}
//                                                 fontWeight="bold"
//                                                 textAnchor="middle"
//                                                 alignmentBaseline="middle"
//                                                 fill="#2d3748"
//                                                 transform={(plot?.type === 'plot' || plot?.type === 'park') ? undefined : rotate ? `rotate(-90 ${centerX} ${centerY})` : undefined}
//                                             >
//                                                 {plot.label}
//                                             </text>
//                                         </g>
//                                     );
//                                 })}
//                                 {selectedElement?.points && selectedElementType === 'plot' && selectedElement.points.map((p, idx) => (
//                                     <circle
//                                         key={`drag-edit-${idx}`}
//                                         cx={p.x}
//                                         cy={p.y}
//                                         r={6}
//                                         fill={idx === focusedPointIndex ? 'red' : 'blue'}
//                                         stroke="#000"
//                                         strokeWidth={1}
//                                         style={{ cursor: 'pointer' }}
//                                     // onMouseDown={() => handleMouseDown(idx, 'edit')}
//                                     />
//                                 ))}


//                             </svg>
//                         </div>
//                     </div>