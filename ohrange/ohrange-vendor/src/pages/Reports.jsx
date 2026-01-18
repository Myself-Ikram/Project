import React, { useState } from 'react';
import { layoutData as initialLayoutData } from './data';
import DirectionImg from '../assets/direction.png'
const LayoutPlanner = () => {
    const [layoutData, setLayoutData] = useState(initialLayoutData);
    const d = layoutData?.plots?.map(i => ({ ...i, points: i?.points?.map(c => ({ ...c, x: c?.x - 150 })) }))
    console.log({ plots: d })

    const { plots } = layoutData;
    const [focusedPointIndex, setFocusedPointIndex] = useState(null);
    const [draggingPointIndex, setDraggingPointIndex] = useState(null);
    const [draggingMode, setDraggingMode] = useState(null); // 'edit' | 'custom'
    const handleMouseDown = (index, mode) => {
        setDraggingPointIndex(index);
        setDraggingMode(mode);
    };

    const handleMouseMove = (e) => {
        if (draggingPointIndex === null) return;

        const svg = e.target.ownerSVGElement;
        const rect = svg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (draggingMode === 'edit' && selectedElement) {
            const updatedPoints = [...selectedElement.points];
            updatedPoints[draggingPointIndex] = { x, y };
            setSelectedElement({ ...selectedElement, points: updatedPoints });
        }

        if (draggingMode === 'custom') {
            const updatedPoints = [...newElement.points];
            updatedPoints[draggingPointIndex] = { x, y };
            setNewElement({ ...newElement, points: updatedPoints });
        }
    };

    const handleMouseUp = () => {
        setDraggingPointIndex(null);
        setDraggingMode(null);
    };

    const [newElement, setNewElement] = useState({
        type: 'plot', // New: Default type
        label: '',
        color: '#F5F5F5',
        points: [],
        referencePlotId: '',
        direction: '',
        width: '',
        height: '',
    });
    const [selectedElement, setSelectedElement] = useState(null);
    const [selectedElementType, setSelectedElementType] = useState(null);
    const [mode, setMode] = useState('auto'); // 'auto' | 'custom'

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewElement((prev) => ({ ...prev, [name]: value }));
    };

    const handlePointsChange = (e) => {
        const points = e.target.value.split(';').map(p => {
            const [x, y] = p.split(',').map(Number);
            return { x, y };
        });
        setNewElement((prev) => ({ ...prev, points }));
    };

    const getBoundingBox = (points) => {
        const xs = points.map(p => p.x);
        const ys = points.map(p => p.y);
        return {
            left: Math.min(...xs),
            right: Math.max(...xs),
            top: Math.min(...ys),
            bottom: Math.max(...ys),
        };
    };

    const addElement = () => {
        const updated = { ...layoutData };
        const newId = Date.now();
        const elementToAdd = {
            id: newId,
            label: newElement.label || `${newElement.type.charAt(0).toUpperCase() + newElement.type.slice(1)} ${plots.length + 1}`,
            color: newElement.color,
            type: newElement.type, // New: Add type to the element
        };

        if (mode === 'custom') {
            elementToAdd.points = newElement.points || [];
        } else if (mode === 'auto') {
            const refPlot = plots.find(p => p.id === Number(newElement.referencePlotId));
            const direction = newElement.direction;
            const width = Number(newElement.width);
            const height = Number(newElement.height);

            if (!refPlot || !direction || !width || !height) {
                alert('Please fill all fields.');
                return;
            }

            const refBox = getBoundingBox(refPlot.points);
            let x = 0, y = 0;

            switch (direction) {
                case 'east':
                    x = refBox.right;
                    y = refBox.top;
                    break;
                case 'west':
                    x = refBox.left - width;
                    y = refBox.top;
                    break;
                case 'north':
                    x = refBox.left;
                    y = refBox.top - height;
                    break;
                case 'south':
                    x = refBox.left;
                    y = refBox.bottom;
                    break;
                default:
                    break;
            }

            elementToAdd.points = [
                { x, y },
                { x: x + width, y },
                { x: x + width, y: y + height },
                { x, y: y + height },
            ];
        }

        updated.plots.push(elementToAdd);
        setLayoutData(updated);
        // Reset inputs after adding
        setNewElement({
            type: 'plot',
            label: '',
            color: '#F5F5F5',
            points: [],
            referencePlotId: '',
            direction: '',
            width: '',
            height: '',
        });
    };

    const handleElementClick = (element) => {
        setSelectedElement(element);
        setSelectedElementType('plot'); // Assuming all selectable elements are plots for now
    };

    const updateElement = () => {
        const updated = { ...layoutData };
        updated.plots = updated.plots.map(p =>
            p.id === selectedElement.id ? selectedElement : p
        );
        setLayoutData(updated);
        setSelectedElement(null);
        setSelectedElementType(null);
    };

    const deleteElement = () => {
        const updated = { ...layoutData };
        updated.plots = updated.plots.filter(p => p.id !== selectedElement.id);
        setLayoutData(updated);
        setSelectedElement(null);
        setSelectedElementType(null);
    };

    return (
        <div className="flex h-screen">
            <div style={{ position: 'absolute', right: 100, top: 100 }}>
                <img src={DirectionImg} style={{ height: 75, width: 75 }} />
            </div>
            <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">

                <h2 className="text-xl font-bold mb-4">Layout Controls</h2>

                {selectedElement ? (
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold">Edit Plot</h3>
                        <input
                            value={selectedElement.label}
                            onChange={(e) => setSelectedElement({ ...selectedElement, label: e.target.value })}
                            className="input input-bordered w-full"
                        />
                        {/* <input
                            value={selectedElement.color}
                            onChange={(e) => setSelectedElement({ ...selectedElement, color: e.target.value })}
                            className="input input-bordered w-full"
                        /> */}
                        <select
                            name="type"
                            value={selectedElement.type || 'plot'}
                            onChange={(e) => setSelectedElement({ ...selectedElement, type: e.target.value })}
                            className="select select-bordered w-full"
                        >
                            <option value="plot">Plot</option>
                            <option value="road">Road</option>
                            <option value="park">Park</option>
                        </select>
                        <div className="space-y-2">
                            {selectedElement.points.map((point, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <input
                                        type="number"
                                        value={point.x}
                                        onChange={(e) => {
                                            const updatedPoints = [...selectedElement.points];
                                            updatedPoints[index].x = Number(e.target.value);
                                            setSelectedElement({ ...selectedElement, points: updatedPoints });
                                        }}
                                        onFocus={() => setFocusedPointIndex(index)}
                                        className="input input-bordered w-24"
                                        placeholder={`x${index + 1}`}
                                    />
                                    <input
                                        type="number"
                                        value={point.y}
                                        onChange={(e) => {
                                            const updatedPoints = [...selectedElement.points];
                                            updatedPoints[index].y = Number(e.target.value);
                                            setSelectedElement({ ...selectedElement, points: updatedPoints });
                                        }}
                                        onFocus={() => setFocusedPointIndex(index)}
                                        className="input input-bordered w-24"
                                        placeholder={`y${index + 1}`}
                                    />
                                    <button
                                        onClick={() => {
                                            const updatedPoints = selectedElement.points.filter((_, i) => i !== index);
                                            setSelectedElement({ ...selectedElement, points: updatedPoints });
                                            setFocusedPointIndex(null);
                                        }}
                                        className="btn btn-error btn-xs"
                                        disabled={selectedElement.points.length <= 3} // Prevent removing below 3 points
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}

                            <button
                                className="btn btn-outline btn-sm mt-2"
                                onClick={() => {
                                    const newPoints = [...selectedElement.points, { x: 0, y: 0 }];
                                    setSelectedElement({ ...selectedElement, points: newPoints });
                                }}
                            >
                                + Add Point
                            </button>
                        </div>



                        <div className="flex justify-between">
                            <button className="btn btn-error btn-sm" onClick={deleteElement}>Delete</button>
                            <button className="btn btn-outline btn-sm" onClick={() => setSelectedElement(null)}>Cancel</button>
                            <button className="btn btn-primary btn-sm" onClick={updateElement}>Save</button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="tabs mb-4">
                            <button className={`tab ${mode === 'auto' ? 'tab-active' : ''}`} onClick={() => setMode('auto')}>By Direction</button>
                            <button className={`tab ${mode === 'custom' ? 'tab-active' : ''}`} onClick={() => setMode('custom')}>Custom Shape</button>
                        </div>

                        {/* New: Type Selector */}
                        <div className="mb-4">
                            <select
                                name="type"
                                value={newElement.type}
                                onChange={handleInputChange}
                                className="select select-bordered w-full"
                            >
                                <option value="plot">Plot</option>
                                <option value="road">Road</option>
                                <option value="park">Park</option>
                            </select>
                        </div>
                        {mode === 'auto' && (
                            <div className="space-y-3">
                                <select name="referencePlotId" value={newElement.referencePlotId} onChange={handleInputChange} className="select select-bordered w-full">
                                    <option value="">Select Reference Plot</option>
                                    {plots?.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                                </select>
                                <select name="direction" value={newElement.direction} onChange={handleInputChange} className="select select-bordered w-full">
                                    <option value="">Select Direction</option>
                                    <option value="north">North</option>
                                    <option value="south">South</option>
                                    <option value="east">East</option>
                                    <option value="west">West</option>
                                </select>
                                <input name="width" placeholder="Width" value={newElement.width} onChange={handleInputChange} className="input input-bordered w-full" />
                                <input name="height" placeholder="Height" value={newElement.height} onChange={handleInputChange} className="input input-bordered w-full" />
                                <input name="label" placeholder="Label (Optional)" value={newElement.label} onChange={handleInputChange} className="input input-bordered w-full" />
                                {/* <input name="color" type="color" placeholder="Color" value={newElement.color} onChange={handleInputChange} className="input input-bordered w-full" /> */}
                                <button onClick={addElement} className="btn btn-primary w-full">Add Element</button>
                            </div>
                        )}
                        {mode === 'custom' && (
                            <div className="space-y-3">
                                <input
                                    name="label"
                                    placeholder="Label (Optional)"
                                    value={newElement.label}
                                    onChange={handleInputChange}
                                    className="input input-bordered w-full"
                                />
                                {/* <input
                                    name="color"
                                    type="color"
                                    value={newElement.color}
                                    onChange={handleInputChange}
                                    className="input input-bordered w-full"
                                /> */}

                                {/* Dynamic Points Inputs */}
                                <div className="space-y-2">
                                    {newElement.points.map((point, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                            <input
                                                type="number"
                                                value={point.x}
                                                onChange={(e) => {
                                                    const updated = [...newElement.points];
                                                    updated[index].x = Number(e.target.value);
                                                    setNewElement({ ...newElement, points: updated });
                                                }}
                                                onFocus={() => setFocusedPointIndex(index)}
                                                className="input input-bordered w-24"
                                                placeholder={`x${index + 1}`}
                                            />
                                            <input
                                                type="number"
                                                value={point.y}
                                                onChange={(e) => {
                                                    const updated = [...newElement.points];
                                                    updated[index].y = Number(e.target.value);
                                                    setNewElement({ ...newElement, points: updated });
                                                }}
                                                onFocus={() => setFocusedPointIndex(index)}
                                                className="input input-bordered w-24"
                                                placeholder={`y${index + 1}`}
                                            />
                                            <button
                                                onClick={() => {
                                                    const updated = newElement.points.filter((_, i) => i !== index);
                                                    setNewElement({ ...newElement, points: updated });
                                                    setFocusedPointIndex(null);
                                                }}
                                                className="btn btn-error btn-xs"
                                                disabled={newElement.points.length <= 3}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}

                                    <button
                                        onClick={() => {
                                            const updated = [...newElement.points, { x: 0, y: 0 }];
                                            setNewElement({ ...newElement, points: updated });
                                        }}
                                        className="btn btn-outline btn-sm mt-2"
                                    >
                                        + Add Point
                                    </button>
                                </div>

                                {/* SVG Preview */}
                                {/* <svg
                                    width={300}
                                    height={300}
                                    className="border border-gray-300 rounded"
                                    onMouseMove={handleMouseMove}
                                    onMouseUp={handleMouseUp}
                                >
                                    {newElement.points?.length >= 3 && (
                                        <>
                                            <polygon
                                                points={newElement.points.map(p => `${p.x},${p.y}`).join(' ')}
                                                fill={newElement.color || '#ccc'}
                                                stroke="#333"
                                                strokeWidth={1.5}
                                            />
                                            {newElement.points.map((p, idx) => (
                                                <circle
                                                    key={`drag-custom-${idx}`}
                                                    cx={p.x}
                                                    cy={p.y}
                                                    r={5}
                                                    fill={idx === focusedPointIndex ? 'red' : 'blue'}
                                                    stroke="#000"
                                                    strokeWidth={1}
                                                    style={{ cursor: 'pointer' }}
                                                    onMouseDown={() => handleMouseDown(idx, 'custom')}
                                                />
                                            ))}
                                        </>
                                    )}
                                </svg> */}


                                <button onClick={addElement} className="btn btn-primary w-full">Add Element</button>
                            </div>
                        )}

                    </>
                )}
            </div>

            <div className="flex-1 p-6 overflow-auto">
                <div className="relative border border-gray-300 bg-white rounded-lg shadow-md" style={{ width: 600, height: 600 }}>
                    <svg width={600} height={600} className="absolute top-0 left-0">
                        {plots.map(plot => {
                            const pointsString = plot.points.map(p => `${p.x},${p.y}`).join(' ');
                            const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
                            const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

                            {/* text */ }
                            const xs = plot.points.map(p => p.x);
                            const ys = plot.points.map(p => p.y);
                            const width = Math.max(...xs) - Math.min(...xs);
                            const height = Math.max(...ys) - Math.min(...ys);
                            const rotate = height > width;
                            return (
                                <g key={plot.id} style={{ cursor: 'pointer' }} onClick={() => handleElementClick(plot)}>
                                    <polygon
                                        points={pointsString}
                                        fill={plot?.type === 'plot' ? '#F5F5F5' : plot?.type === 'park' ? 'green' : 'gray'}
                                        stroke="#4a5568"
                                        strokeWidth={1.5}
                                        opacity="0.9"
                                    />
                                    <text
                                        x={centerX}
                                        y={centerY}
                                        fontSize={12}
                                        fontWeight="bold"
                                        textAnchor="middle"
                                        alignmentBaseline="middle"
                                        fill="#2d3748"
                                        transform={(plot?.type === 'plot' || plot?.type === 'park') ? undefined : rotate ? `rotate(-90 ${centerX} ${centerY})` : undefined}
                                    >
                                        {plot.label}
                                    </text>
                                </g>
                            );
                        })}
                        {selectedElement?.points && selectedElementType === 'plot' && selectedElement.points.map((p, idx) => (
                            <circle
                                key={`drag-edit-${idx}`}
                                cx={p.x}
                                cy={p.y}
                                r={6}
                                fill={idx === focusedPointIndex ? 'red' : 'blue'}
                                stroke="#000"
                                strokeWidth={1}
                                style={{ cursor: 'pointer' }}
                                onMouseDown={() => handleMouseDown(idx, 'edit')}
                            />
                        ))}


                    </svg>
                </div>
            </div>
        </div>
    );
};

export default LayoutPlanner;