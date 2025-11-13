// SelectionsPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Card, Badge, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faEye, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const SelectionsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get project name from location state
    const projectName = location.state?.projectName || '';
    const existingSelections = location.state?.existingSelections || {};
    
    const [selectedSection, setSelectedSection] = useState('Finishing Materials');
    const [notes, setNotes] = useState('Standard');
    const [images, setImages] = useState([]);
    
    // State to store all selections
    const [allSelections, setAllSelections] = useState(existingSelections || {});
    
    // State for current section data
    const [currentSectionData, setCurrentSectionData] = useState([]);

    // Sample data for different sections
    const finishingMaterials = [
        { label: 'Casing', materials: '', supplier: '' },
        { label: 'Baseboard', materials: '', supplier: '' },
        { label: 'Header', materials: '', supplier: '' },
        { label: 'Doors', materials: '', supplier: '' },
        { label: 'Hinges', materials: '', supplier: '' },
        { label: 'Posts', materials: '', supplier: '' },
        { label: 'Interior Railings', materials: '', supplier: '' },
        { label: 'Spindles', materials: '', supplier: '' },
        { label: 'Spindle Pattern', materials: '', supplier: '' },
        { label: 'Interior Locks', materials: '', supplier: '' },
        { label: 'Main Entry Lock', materials: '', supplier: '' },
        { label: 'Toilet Paper Holders/Towel Bars', materials: '', supplier: '' },
    ];

    const flooringData = [
        { label: 'Front Entry', materials: '', supplier: '' },
        { label: 'Mudroom Floor', materials: '', supplier: '' },
        { label: 'Spice Kitchen Floor', materials: '', supplier: '' },
        { label: '1st Floor Bathroom Floor', materials: '', supplier: '' },
        { label: '2nd Floor Common Bathroom Floor', materials: '', supplier: '' },
        { label: '2nd Floor Jack&Jill / 2nd Master Bathroom Floor', materials: '', supplier: '' },
        { label: '2nd Floor Main Master Ensuite Floor', materials: '', supplier: '' },
        { label: '2nd Floor Main Master Ensuite Shower Base', materials: '', supplier: '' },
        { label: 'Laundry Floor', materials: '', supplier: '' },
        { label: '1st Floor Bathroom Wall', materials: '', supplier: '' },
        { label: '2nd Floor Common Bathroom Wall', materials: '', supplier: '' },
        { label: '2nd Floor Jack&Jill / 2nd Master Bathroom Wall', materials: '', supplier: '' },
        { label: '2nd Floor Main Master Ensuite Shower Wall', materials: '', supplier: '' },
        { label: '2nd Floor Main Master Ensuite Walls (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Side Entry (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Floor (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Bathroom Floor (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Bathroom Wall (If Applicable)', materials: '', supplier: '' },
    ];

    const CabinetryAndOthers = [
        { label: 'Main Kitchen Cabinet Style / Profile', materials: '', supplier: '' },
        { label: 'Main Kitchen Cabinet Colour', materials: '', supplier: '' },
        { label: 'Main Kitchen Cabinet Handle', materials: '', supplier: '' },
        { label: 'Main Kitchen Island Cabinet Style / Profile', materials: '', supplier: '' },
        { label: 'Main Kitchen Island Cabinet Colour', materials: '', supplier: '' },
        { label: 'Main Kitchen Island Cabinet Handle', materials: '', supplier: '' },
        { label: 'Spice Kitchen Cabinet Style / Profile (If Applicable)', materials: '', supplier: '' },
        { label: 'Spice Kitchen Cabinet Colour (If Applicable)', materials: '', supplier: '' },
        { label: 'Spice Kitchen Cabinet Handle (If Applicable)', materials: '', supplier: '' },
        { label: 'Bathroom Cabinet Style / Profile', materials: '', supplier: '' },
        { label: 'Bathroom Cabinet Colour', materials: '', supplier: '' },
        { label: 'Bathroom Cabinet Handle', materials: '', supplier: '' },
        { label: 'Primary Master Bathroom Cabinet Style / Profile', materials: '', supplier: '' },
        { label: 'Primary Master Bathroom Cabinet Colour', materials: '', supplier: '' },
        { label: 'Primary Master Bathroom Cabinet Handle', materials: '', supplier: '' },
        { label: 'Laundry Cabinet Style / Profile', materials: '', supplier: '' },
        { label: 'Laundry Cabinet Colour', materials: '', supplier: '' },
        { label: 'Laundry Cabinet Handle', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Cabinet Style / Profile (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Cabinet Colour (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Cabinet Handle (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Bathroom Cabinet Style / Profile (If Applicable)Laundry Cabinet Handle', materials: '', supplier: '' },
        { label: 'Basement Bathroom Cabinet  Colour (If Applicable)Laundry Cabinet Handle', materials: '', supplier: '' },
        { label: 'Basement Bathroom  Cabinet Handle (If Applicable)Laundry Cabinet Handle', materials: '', supplier: '' },
    ];
    
    const PaintData = [
        { label: 'Primary Wall Paint', materials: '', supplier: '' },
        { label: 'Feature Wall Paint (If Applicable)', materials: '', supplier: '' },
        { label: 'Doors', materials: '', supplier: '' },
        { label: 'Baseboards / Casings', materials: '', supplier: '' },
        { label: 'Railing Frame', materials: '', supplier: '' },
        { label: 'Any Highlights', materials: '', supplier: '' },
    ];
    
    const PlumbingData = [
        { label: 'Main Kitchen Sink', materials: '', supplier: '' },
        { label: 'Spice Kitchen Sink (If Applicable', materials: '', supplier: '' },
        { label: 'Bathroom Sinks', materials: '', supplier: '' },
        { label: 'Toilets', materials: '', supplier: '' },
        { label: 'Bathroom Taps', materials: '', supplier: '' },
        { label: 'Kitchen Tap', materials: '', supplier: '' },
        { label: 'Spice Kitchen Tap (If Applicable)', materials: '', supplier: '' },
        { label: 'Shower Taps', materials: '', supplier: '' },
        { label: '1st Floor Shower / Tub', materials: '', supplier: '' },
        { label: '2nd Floor Common Bathroom Shower / Tub', materials: '', supplier: '' },
        { label: '2nd Floor Jack&Jill / 2nd Master Bathroom Shower / Tub', materials: '', supplier: '' },
        { label: '2nd Floor Main Master Ensuite Tub', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Sink (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Bathroom Sink (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Bathroom Tap (If Applicable)', materials: '', supplier: '' },
        { label: 'Basement Wet Bar / Kitchen Tap (If Applicable)', materials: '', supplier: '' },
    ];

    const MirrorAndGlasswork = [
        { label: '1st Floor Bathroom Vanity Mirror', materials: '', supplier: '' },
        { label: '2nd Floor Common Bathroom Vanity Mirror', materials: '', supplier: '' },
        { label: '2nd Floor Jack&Jill / 2nd Master Bathroom Vanity Mirror', materials: '', supplier: '' },
        { label: '2nd Floor Primary Master Ensuite Vanity Mirror', materials: '', supplier: '' },
        { label: 'Basement Bathroom Vanity Mirror (If Applicable)', materials: '', supplier: '' },
    ];

    // Initialize current section data
    useEffect(() => {
        let data = [];
        
        if (selectedSection === 'Finishing Materials') {
            data = finishingMaterials;
        } else if (selectedSection === 'Flooring') {
            data = flooringData;
        } else if (selectedSection === 'Cabinetry & Others') {
            data = CabinetryAndOthers;
        } else if (selectedSection === 'Paint') {
            data = PaintData;
        } else if(selectedSection === 'Plumbing') {
            data = PlumbingData;
        } else if(selectedSection === 'Mirror & Glasswork') {
            data = MirrorAndGlasswork;
        }
        
        // If we have existing data for this section, use it
        if (allSelections[selectedSection]) {
            data = allSelections[selectedSection].items || data;
            setNotes(allSelections[selectedSection].notes || 'Standard');
            setImages(allSelections[selectedSection].images || []);
        }
        
        setCurrentSectionData(data);
    }, [selectedSection, allSelections]);

    // Handle file upload
    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            url: URL.createObjectURL(file),
            file: file
        }));
        setImages(prev => [...prev, ...newImages]);
    };

    // Handle image removal
    const removeImage = (id) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    // Update item value in current section
    const updateItemValue = (index, field, value) => {
        const updated = [...currentSectionData];
        updated[index][field] = value;
        setCurrentSectionData(updated);
    };

    // Save current section data
    const saveCurrentSection = () => {
        setAllSelections(prev => ({
            ...prev,
            [selectedSection]: {
                items: currentSectionData,
                notes: notes,
                images: images
            }
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Save current section data
        saveCurrentSection();
        
        // Navigate back to project management page with selections data
        navigate('/project-management-owner', {
            state: {
                selections: allSelections,
                projectName: projectName
            }
        });
    };

    // Handle back button
    const handleBack = () => {
        // Save current section data before going back
        saveCurrentSection();
        
        // Navigate back to project management page with selections data
        navigate('/project-management-owner', {
            state: {
                selections: allSelections,
                projectName: projectName
            }
        });
    };

    return (
        <div className="p-4 bg-white" style={{ minHeight: '100vh' }}>
            {/* Header with Back Button */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Button variant="light" className="d-flex align-items-center gap-2" onClick={handleBack}>
                    <FontAwesomeIcon icon={faArrowLeft} /> Back to Projects
                </Button>
                <h5 className="fw-bold mb-0">{projectName} - Selections</h5>
                <div></div> {/* Empty div for flex alignment */}
            </div>

            {/* Section Selector */}
            <div className="mb-4">
                <Form.Group controlId="sectionSelector" className='d-flex align-items-center'>
                    <Form.Label className="fw-bold m-2">Choose a Section:</Form.Label>
                    <Form.Select
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                        className="w-auto"
                    >
                        <option>Finishing Materials</option>
                        <option>Flooring</option>
                        <option>Cabinetry & Others</option>
                        <option>Paint</option>
                        <option>Plumbing</option>
                        <option>Mirror & Glasswork</option>
                    </Form.Select>
                    
                    {/* Show badge if section has been saved */}
                    {allSelections[selectedSection] && (
                        <Badge bg="success" className="ms-2">Saved</Badge>
                    )}
                </Form.Group>
            </div>

            {/* Main Content */}
            <div className="bg-white p-4 rounded shadow-sm">
                {/* Dynamic Header */}
                <h6 className="text-center fw-bold mb-4">{selectedSection.toUpperCase()}</h6>

                {/* Material List - Match Screenshot Layout */}
                <div className="mb-4">
                    {currentSectionData.map((item, index) => (
                        <Row key={index} className="align-items-center mb-3 g-3">
                            <Col md={3}>
                                <Form.Label className="mb-0">{item.label}</Form.Label>
                            </Col>
                            <Col md={4}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Materials"
                                    value={item.materials}
                                    onChange={(e) => updateItemValue(index, 'materials', e.target.value)}
                                    className="shadow-sm border rounded"
                                />
                            </Col>
                            <Col md={4}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Supplier"
                                    value={item.supplier}
                                    onChange={(e) => updateItemValue(index, 'supplier', e.target.value)}
                                    className="shadow-sm border rounded"
                                />
                            </Col>
                        </Row>
                    ))}
                </div>

                {/* Additional Notes & Attach Images - Match Screenshot Layout */}
                <Row className="g-4">
                    <Col md={6}>
                        <Form.Group controlId="additionalNotes">
                            <Form.Label className="fw-bold">Additional Finishings Notes</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={4}
                                placeholder="Type here..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="shadow-sm border rounded"
                            />
                        </Form.Group>
                    </Col>

                    <Col md={6}>
                        <Form.Group controlId="attachImages">
                            <Form.Label className="fw-bold">Attach Images</Form.Label>
                            <Form.Control
                                type="file"
                                multiple
                                onChange={handleFileUpload}
                                className="shadow-sm mb-2 border rounded"
                            />

                            {/* Image Preview - Show Thumbnails with View Buttons */}
                            {images.length > 0 && (
                                <div className="border rounded p-3">
                                    <div className="d-flex flex-wrap gap-3">
                                        {images.map((image) => (
                                            <div key={image.id} className="d-flex flex-column align-items-center">
                                                <div className="position-relative mb-2" style={{ width: '150px', height: '150px', overflow: 'hidden', borderRadius: '8px' }}>
                                                    <img
                                                        src={image.url}
                                                        alt={image.name}
                                                        className="img-fluid w-100 h-100 object-fit-cover"
                                                    />
                                                </div>
                                                <div className="d-flex gap-2">
                                                    <Button
                                                        variant="primary"
                                                        size="sm"
                                                        onClick={() => window.open(image.url, '_blank')}
                                                    >
                                                        <FontAwesomeIcon icon={faEye} />
                                                    </Button>
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => removeImage(image.id)}
                                                    >
                                                        <FontAwesomeIcon icon={faTrash} />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Placeholder for no images */}
                            {images.length === 0 && (
                                <div className="border rounded p-3 text-center text-muted">
                                    Add Images here
                                </div>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                {/* Submit Button - Match Screenshot Style */}
                <div className="text-center mt-5">
                    <Button
                        variant="warning"
                        size="lg"
                        className="px-5 py-2 fw-bold rounded-pill"
                        onClick={handleSubmit}
                    >
                        Submit
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SelectionsPage;