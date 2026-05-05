# Project Requirements Document (PRD): Correspondencia

## 1. Project Overview

**Project Name:** Correspondencia (Document Tracking System)
**Objective:** To manage and audit the lifecycle of internal and external document requests, ensuring full traceability, time management per stage, and secure document handling.

## 2. Target Audience & Roles

- **Recepcionistas (Reception):** Initial document intake, scanning, metadata entry, and workflow orchestration.
- **Gerencia (Management):** Reviewers and approvers who provide comments or additional supporting documents.
- **Unidades Administrativas (IT, HR, Audit, etc.):** Units responsible for resolving specific tasks within a request.
- **Administradores:** Manage RBAC, entity directories, and system configurations.

## 3. Key Functional Requirements

### 3.1. Document Intake & Registration

- **Metadata Capture:** Document date, receipt date/time, requesting entity, document type, importance level, and sensitivity.
- **Scanning & Upload:** Integration for uploading scanned PDF documents.
- **Correlative Generation:** Automatic generation of unique tracking IDs (e.g., DI-001-2025) that reset annually.

### 3.2. Workflow & Traceability

- **Sequential & Parallel Routing:** Reception can route documents to one or multiple units simultaneously.
- **Time Tracking:** Automatic logging of start time (when a user opens a document) and end time (when a stage is finalized) for every step.
- **Immutable Logs (Bitácora):** A non-deletable history of all actions, comments, and document version paths.
- **Delegation:** Temporary role assignment (e.g., "Gerente en funciones") to cover absences while maintaining proper permissions.

### 3.3. Document Management

- **Local Storage:** Files are stored on a local server; database stores only the file paths.
- **Append-Only Logic:** Documents cannot be deleted by users. Errors are corrected by re-uploading in subsequent stages, with the log maintaining the history.
- **Integrated Viewer:** A built-in PDF viewer for reviewing documents within the platform.

## 4. Technical Architecture

- **Frontend:** React (Role-based views).
- **Backend:** .NET Core 10 API.
- **Database:** Relational database for metadata and audit trails.
- **Storage:** Scalable local file system storage.

## 5. UI/UX Principles

- **Corporate Identity:** Professional aesthetic using a deep blue palette (#0D3B66).
- **Efficiency:** Minimalist headers and navigation focused on task management.
- **Clarity:** Real-time SLA metrics and visual indicators for pending/overdue tasks.

## 6. Out of Scope

- Cloud-based storage (AWS/Azure).
- Hard deletion of physical files.
- Automated document versioning in the file system (only current path is shown).
- Automatic rule-based delegation.
