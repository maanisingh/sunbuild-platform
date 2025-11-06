import React from "react";
import DashboardStats from "./DashboardStats";
import { Camera, Edit3, AlertTriangle, Send } from "lucide-react";
import { Button, Card, Container, Row, Col, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const DailyLogsOverview = () => {
  return (
    <div>
      <DashboardStats />
      <Container fluid className="py-4 bg-light min-vh-100">
        {/* -------- CARD 1 -------- */}
        <div className="mb-5">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4 gap-3">
            <h1 className="fw-semibold text-dark fs-4 fs-sm-3 mb-0">
              Daily Logs Overview
            </h1>
            <Button
              variant="warning"
              className="text-white fw-medium py-2 px-4 d-flex align-items-center justify-content-center gap-2"
            >
              <span className="fw-bold fs-5">+</span> Create Log Entry
            </Button>
          </div>

          <Card className="shadow-sm border rounded-4 p-4">
            <Row className="gy-3">
              <Col sm={8}>
                <h5 className="fw-semibold text-dark mb-1">
                  South Shore Estates
                </h5>
                <p className="text-secondary small mb-1">2024-01-13 • Time</p>
                <Badge
                  bg="light"
                  text="dark"
                  className="border fw-medium small px-2 py-1"
                >
                  Framing Crew A
                </Badge>
              </Col>
              <Col sm={4} className="text-sm-end">
                <p className="text-secondary small mb-1">
                  By <span className="fw-medium">Mike Chen</span>
                </p>
                <p className="fw-semibold text-dark mb-0">12 Photos</p>
              </Col>
            </Row>

            <div className="mt-3">
              <h6 className="fw-semibold text-dark mb-2">Activities :</h6>
              <ul className="text-secondary small mb-0 ps-3">
                <li>Completed framing on units 12-14</li>
                <li>Started electrical rough-in prep</li>
                <li>Delivered lumber for next phase</li>
              </ul>
            </div>

            <div className="mt-3">
              <h6 className="fw-semibold text-danger mb-1">Issues:</h6>
              <p className="small text-warning d-flex align-items-center gap-2 mb-0">
                <AlertTriangle size={16} className="text-warning" />
                Minor delay on electrical delivery
              </p>
            </div>

            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mt-4 gap-3">
              <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-sm-auto">
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                >
                  <Camera size={16} /> View Photos
                </Button>
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                >
                  <Edit3 size={16} /> Edit
                </Button>
              </div>

              <Button
                variant="warning"
                className="text-white fw-medium d-flex align-items-center justify-content-center gap-2 px-4"
              >
                <Send size={16} /> Share Report
              </Button>
            </div>
          </Card>
        </div>

        {/* -------- CARD 2 -------- */}
        <div>
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4 gap-3">
            <h1 className="fw-semibold text-dark fs-4 fs-sm-3 mb-0">
              Daily Logs Overview
            </h1>
            <Button
              variant="warning"
              className="text-white fw-medium py-2 px-4 d-flex align-items-center justify-content-center gap-2"
            >
              <span className="fw-bold fs-5">+</span> Create Log Entry
            </Button>
          </div>

          <Card className="shadow-sm border rounded-4 p-4">
            <Row className="gy-3">
              <Col sm={8}>
                <h5 className="fw-semibold text-dark mb-1">Lakefront Custom</h5>
                <p className="text-secondary small mb-1">
                  2024-01-12 • Overcast, 8°C
                </p>
                <Badge
                  bg="light"
                  text="dark"
                  className="border fw-medium small px-2 py-1"
                >
                  Foundation Crew
                </Badge>
              </Col>
              <Col sm={4} className="text-sm-end">
                <p className="text-secondary small mb-1">
                  By <span className="fw-medium">Sarah Johnson</span>
                </p>
                <p className="fw-semibold text-dark mb-0">8 Photos</p>
              </Col>
            </Row>

            <div className="mt-3">
              <h6 className="fw-semibold text-dark mb-2">Activities :</h6>
              <ul className="text-secondary small mb-0 ps-3">
                <li>Poured foundation walls</li>
                <li>Installed vapor barrier</li>
                <li>Backfilled north side</li>
              </ul>
            </div>

            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mt-4 gap-3">
              <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-sm-auto">
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                >
                  <Camera size={16} /> View Photos
                </Button>
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                >
                  <Edit3 size={16} /> Edit
                </Button>
              </div>

              <Button
                variant="warning"
                className="text-white fw-medium d-flex align-items-center justify-content-center gap-2 px-4"
              >
                <Send size={16} /> Share Report
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default DailyLogsOverview;