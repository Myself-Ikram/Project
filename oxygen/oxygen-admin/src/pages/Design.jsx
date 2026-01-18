import React, { useEffect, useState } from 'react';
import { layoutData as initialLayoutData } from './data';
import DirectionImg from '../assets/direction.png'
import { replace, useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa'; // FontAwesome back arrow
import { axiosRequest } from '../utlis/axiosconfig';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';

const LayoutPlanner = () => {
    const navigate = useNavigate()
    const location = useLocation();
    const { height, width } = location.state || {};
    const { ventureId } = useParams(); // ✅ This gets the ventureId from URL
    const [layoutData, setLayoutData] = useState({ plots: [] });
    const [isLoading, setLoading] = useState(true)

    // Fetch
    const fetchVentureDesign = async () => {
        setLoading(true);
        try {

            const res = await axiosRequest({ url: '/admin/venture/design/list/' + ventureId });
            if (res.data) {
                setLayoutData({ ...res.data, plots: res.data?.plot, plot: undefined })
            }
            // setLayoutData()
            // setVentures(res || []);
            // setLayoutData(initialLayoutData); // For testing
        } catch (err) {
            toast.error(`Failed to fetch ventures: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchVentureDesign();
    }, []);

    const { plots } = layoutData;
    const [focusedPointIndex, setFocusedPointIndex] = useState(null);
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
    const addElement = async () => {

        const updated = { ...layoutData };
        const elementToAdd = {
            label: newElement.label || `${newElement.type.charAt(0).toUpperCase() + newElement.type.slice(1)} ${plots.length + 1}`,
            type: newElement.type, // New: Add type to the element
        };

        if (mode === 'custom') {
            elementToAdd.points = newElement.points || [];
        } else if (mode === 'auto') {
            const refPlot = plots.find(p => p._id === newElement.referencePlotId);
            const direction = newElement.direction;
            const width = Number(newElement.width);
            const height = Number(newElement.height);
            console.log(refPlot, newElement, 'hi');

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

        try {
            let res = {}
            if (!layoutData?._id) {
                res = await axiosRequest({
                    url: `/admin/venture/design`,
                    method: 'POST',
                    data: {
                        venture_id: ventureId,
                        plot: [elementToAdd]
                    },
                });
                fetchVentureDesign()
                toast.success('Updated successfully');
            } else {
                res = await axiosRequest({
                    url: '/admin/venture/design/plot/' + layoutData?._id,
                    method: 'POST',
                    data: {
                        plot: [elementToAdd]
                    },
                });
                setLayoutData({ ...updated, plots: res?.plot });
                toast.success('Updated successfully');
            }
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
            handleCloseModal();
        } catch (err) {
            toast.error(`Error: ${err.message || 'Operation failed'}`);
        }

    };

    const handleElementClick = (element) => {
        setSelectedElement(element);
        setSelectedElementType('plot'); // Assuming all selectable elements are plots for now
    };

    const updateElement = async () => {
        const updated = { ...layoutData };
        // const label = responseData?.find(i => i?.label === )
        updated.plots = updated.plots.map(p => {
            const data = p._id === selectedElement._id ? selectedElement : p
            return data
        }

        );
        try {

            await axiosRequest({
                url: '/admin/venture/design/plot/' + layoutData?._id + '/' + selectedElement?._id,
                method: 'PATCH',
                data: {
                    ...selectedElement
                },
            });
            setLayoutData(updated);
            setSelectedElement(null);
            setSelectedElementType(null);
            toast.success('Updated successfully');
        } catch (err) {
            toast.error(`Error: ${err.message || 'Operation failed'}`);
        }

    };

    const deleteElement = async () => {
        if (!window.confirm('Are you sure you want to delete this venture?')) return;
        try {
            await axiosRequest({
                url: `/admin/venture/design/plot/${layoutData?._id}/${selectedElement?._id}`,
                method: 'DELETE',
            });
            const updated = { ...layoutData };
            updated.plots = updated.plots.filter(p => p._id !== selectedElement._id);
            setLayoutData(updated);
            setSelectedElement(null);
            setSelectedElementType(null);
            toast.success('Venture deleted successfully');
            fetchVentures();
        } catch (err) {
            toast.error(`Error: ${err.message || 'Delete failed'}`);
        }

    };

    return (
        <>
            <div className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm border-b">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded hover:bg-gray-100 transition"
                >
                    <FaArrowLeft className="w-4 h-4 text-gray-600" />
                </button>
                <span className="text-sm text-gray-700">Back to Ventures</span>

                <span className="ml-auto text-xs text-gray-400">Venture ID: {ventureId}</span>
            </div>

            <div className="flex h-screen">
                <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">

                    <div className='flex items-center justify-between'>
                        <h2 className="text-xl font-bold mb-4">Layout Controls</h2>
                        <img src={DirectionImg} style={{ height: 75, width: 75 }} />
                    </div>

                    {selectedElement ? (
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">Edit Plot</h3>
                            <label className='text-xs'>Label</label>
                            <input
                                value={selectedElement.label}
                                onChange={(e) => setSelectedElement({ ...selectedElement, label: e.target.value })}
                                className="input input-bordered w-full"
                            />
                            <label className='text-xs'>Type</label>
                            <select
                                name="type"
                                value={selectedElement.type || 'plot'}
                                onChange={(e) => setSelectedElement({ ...selectedElement, type: e.target.value })}
                                className="select select-bordered w-full"
                            >
                                <option value="plot">Plot</option>
                                <option value="road">Road</option>
                                <option value="park">Park</option>
                                <option value="other">Other</option>
                                <option value="shape">Shape</option>
                            </select>
                            <div className="space-y-2">
                                <label className='text-xs'>Points</label>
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
                                            className="input input-bordered w-14"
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
                                            className="input input-bordered w-14"
                                            placeholder={`y${index + 1}`}
                                        />
                                        {/* Move Up Button */}
                                        <button
                                            onClick={() => {
                                                if (index > 0) {
                                                    const updatedPoints = [...selectedElement.points];
                                                    const [movedPoint] = updatedPoints.splice(index, 1);
                                                    updatedPoints.splice(index - 1, 0, movedPoint);
                                                    setSelectedElement({ ...selectedElement, points: updatedPoints });
                                                    setFocusedPointIndex(index - 1); // Keep focus on the moved point
                                                }
                                            }}
                                            className="btn btn-ghost btn-xs"
                                            disabled={index === 0} // Disable if already at the top
                                        >
                                            ⬆️
                                        </button>
                                        {/* Move Down Button */}
                                        <button
                                            onClick={() => {
                                                if (index < selectedElement.points.length - 1) {
                                                    const updatedPoints = [...selectedElement.points];
                                                    const [movedPoint] = updatedPoints.splice(index, 1);
                                                    updatedPoints.splice(index + 1, 0, movedPoint);
                                                    setSelectedElement({ ...selectedElement, points: updatedPoints });
                                                    setFocusedPointIndex(index + 1); // Keep focus on the moved point
                                                }
                                            }}
                                            className="btn btn-ghost btn-xs"
                                            disabled={index === selectedElement.points.length - 1} // Disable if already at the bottom
                                        >
                                            ⬇️
                                        </button>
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
                                    className="btn btn-outline btn-sm my-2"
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
                                <label className='text-xs'>Type</label>
                                <select
                                    name="type"
                                    value={newElement.type}
                                    onChange={handleInputChange}
                                    className="select select-bordered w-full"
                                >
                                    <option value="plot">Plot</option>
                                    <option value="road">Road</option>
                                    <option value="park">Park</option>
                                    <option value="other">Other</option>
                                    <option value="shape">Shape</option>
                                </select>
                            </div>
                            {mode === 'auto' && (
                                <div className="space-y-3">
                                    <label className='text-xs'>Reference</label>
                                    <select name="referencePlotId" value={newElement.referencePlotId} onChange={handleInputChange} className="select select-bordered w-full">
                                        <option value="">Select Reference Plot</option>
                                        {plots?.map(p => <option key={p._id} value={p._id}>{p.label}</option>)}
                                    </select>
                                    <label className='text-xs'>Direction</label>
                                    <select name="direction" value={newElement.direction} onChange={handleInputChange} className="select select-bordered w-full">
                                        <option value="">Select Direction</option>
                                        <option value="north">North</option>
                                        <option value="south">South</option>
                                        <option value="east">East</option>
                                        <option value="west">West</option>
                                    </select>
                                    <label className='text-xs'>Width</label>
                                    <input name="width" placeholder="Width" value={newElement.width} onChange={handleInputChange} className="input input-bordered w-full" />
                                    <label className='text-xs'>Height</label>
                                    <input name="height" placeholder="Height" value={newElement.height} onChange={handleInputChange} className="input input-bordered w-full" />
                                    <label className='text-xs'>Label</label>
                                    <input name="label" placeholder="Label (Optional)" value={newElement.label} onChange={handleInputChange} className="input input-bordered w-full" />
                                    {/* <input name="color" type="color" placeholder="Color" value={newElement.color} onChange={handleInputChange} className="input input-bordered w-full" /> */}
                                    <button onClick={addElement} className="btn btn-primary w-full">Add Element</button>
                                </div>
                            )}
                            {mode === 'custom' && (
                                <div className="space-y-3">
                                    <label className='text-xs'>Label</label>
                                    <input
                                        name="label"
                                        placeholder="Label (Optional)"
                                        value={newElement.label}
                                        onChange={handleInputChange}
                                        className="input input-bordered w-full"
                                    />

                                    <div className="space-y-2">
                                        <label className='text-xs'>Points: </label>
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
                                            className="btn btn-outline btn-sm my-2"
                                        >
                                            + Add Point
                                        </button>
                                    </div>
                                    <button onClick={addElement} className="btn btn-primary w-full">Add Element</button>
                                </div>
                            )}

                        </>
                    )}
                </div>

                <div className="flex-1 p-6 overflow-auto">
                    <div className="relative border border-gray-300 bg-white rounded-lg shadow-md" style={{ width: layoutData?.venture_id?.width, height: layoutData?.venture_id?.height }}>
                        <svg width={layoutData?.venture_id?.width} height={layoutData?.venture_id?.height} className="absolute top-0 left-0">
                            {[...plots]
                                ?.sort((a, b) => {
                                    // Shapes first (lowest in render order)
                                    if (a.type === 'shape') return -1;
                                    if (b.type === 'shape') return 1;
                                    return 0;
                                })?.map(plot => {
                                    const pointsString = plot.points.map(p => `${p.x},${p.y}`).join(' ');
                                    const centerX = plot.points.reduce((sum, p) => sum + p.x, 0) / plot.points.length;
                                    const centerY = plot.points.reduce((sum, p) => sum + p.y, 0) / plot.points.length;

                                    const xs = plot.points.map(p => p.x);
                                    const ys = plot.points.map(p => p.y);
                                    const width = Math.max(...xs) - Math.min(...xs);
                                    const height = Math.max(...ys) - Math.min(...ys);

                                    // Rotate only for road and only if height > width
                                    let angle = 0;
                                    if (plot?.type === 'road') {
                                        angle = height > width ? -90 : 0; // -90 for vertical roads
                                    }

                                    return (
                                        <g key={plot._id} style={{ cursor: 'pointer', }} onClick={() => handleElementClick(plot)}>
                                            <polygon
                                                points={pointsString}
                                                fill={plot?.type === 'plot' ? '#F5F5F5' : plot?.type === 'park' ? 'green' : 'gray'}
                                                stroke="#4a5568"
                                                strokeWidth={1.5}
                                                opacity="0.9"
                                                style={{ zIndex: plot?.type === 'shape' ? -10 : 10 }}
                                            />
                                            <text
                                                x={centerX}
                                                y={centerY}
                                                fontSize={plot?.type === 'road' ? 10 : 12}
                                                fontWeight="bold"
                                                textAnchor="middle"
                                                alignmentBaseline="middle"
                                                fill={plot?.type === 'road' ? '#ffffff' : '#000000'}
                                                transform={plot?.type === 'road' && angle !== 0 ? `rotate(${angle} ${centerX} ${centerY})` : undefined}
                                            >
                                                {plot?.label}
                                                {/* {plot?.type === 'road' ? ' - '.repeat(Math.max(width, height) / 10) : plot.label} */}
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
                                />
                            ))}
                        </svg>

                    </div>
                </div>
            </div>
        </>
    );
};

export default LayoutPlanner;