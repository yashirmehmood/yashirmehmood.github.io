import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import EducationImg from "./EducationImg";
import {
  competitiveSites,
  certifications,
  transcripts,
  degreeCertificates,
} from "../../portfolio";
import "./EducationComponent.css";
import { Fade } from "react-reveal";

function DocumentSection({ theme, title, docs, icon, iconLabel }) {
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="transcripts-section">
        <h2 className="transcripts-title" style={{ color: theme.text }}>
          {title}
        </h2>
        <div className="transcripts-grid">
          {docs.map((d, i) => (
            <a
              key={i}
              href={d.file}
              target="_blank"
              rel="noopener noreferrer"
              className="transcript-card"
              style={{
                background: theme.highlight,
                borderColor: theme.imageHighlight,
              }}
            >
              <span className="transcript-icon" role="img" aria-label={iconLabel}>
                {icon}
              </span>
              <div className="transcript-info">
                <div className="transcript-degree" style={{ color: theme.text }}>
                  {d.title}
                </div>
                <div className="transcript-uni" style={{ color: theme.secondaryText }}>
                  {d.university}
                </div>
              </div>
              <span className="transcript-action" style={{ color: theme.imageHighlight }}>
                View PDF →
              </span>
            </a>
          ))}
        </div>
      </div>
    </Fade>
  );
}

class Education extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="education-main">
        <Header theme={this.props.theme} />
        <div className="basic-education">
          <Fade bottom duration={2000} distance="40px">
            <div className="heading-div">
              <div className="heading-img-div">
                <EducationImg theme={theme} />
              </div>
              <div className="heading-text-div">
                <h1 className="heading-text" style={{ color: theme.text }}>
                  Education
                </h1>
                <h3 className="heading-sub-text" style={{ color: theme.text }}>
                  Basic Qualification and Certifications
                </h3>
                <CompetitiveSites logos={competitiveSites.competitiveSites} />
              </div>
            </div>
          </Fade>
          <Educations theme={this.props.theme} />

          <DocumentSection
            theme={theme}
            title="Degree Certificates"
            docs={degreeCertificates}
            icon="📜"
            iconLabel="scroll"
          />
          <DocumentSection
            theme={theme}
            title="Academic Transcripts"
            docs={transcripts}
            icon="🎓"
            iconLabel="graduation cap"
          />

          {certifications.certifications.length > 0 ? (
            <Certifications theme={this.props.theme} />
          ) : null}
        </div>
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Education;
