# Course Registration API

A RESTful CRUD backend for a Course Registration System built with **Node.js**, **Express**, and **TypeScript**, using **AWS DynamoDB** (single-table design) as the database.

## Features

- **Course Offerings** — Create and manage course offerings with capacity limits
- **Employee Registration** — Register employees for courses with duplicate and capacity checks
- **Course Allotment** — Allot courses based on minimum enrollment thresholds
- **Registration Cancellation** — Cancel registrations with allotment-lock protection

## Technology Stack

| Concern        | Technology                                    |
| -------------- | --------------------------------------------- |
| Runtime        | Node.js                                       |
| Framework      | Express.js                                    |
| Language       | TypeScript (strict mode)                      |
| Database       | AWS DynamoDB (single table)                   |
| AWS SDK        | @aws-sdk/client-dynamodb + @aws-sdk/lib-dynamodb |
| Environment    | dotenv                                        |

## Getting Started

### Prerequisites

- Node.js (v18+)
- AWS account with DynamoDB access
- AWS credentials (Access Key ID + Secret Access Key)

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and fill in your AWS credentials:

```bash
cp .env.example .env
```

```env
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
DYNAMO_TABLE_NAME=CourseManagementTable
PORT=3000
```

### Create DynamoDB Table

```bash
npm run create-table
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

## API Reference

### 1. Add Course Offering

**`POST /add/courseOffering`**

```json
{
  "course_name": "JAVA",
  "instructor_name": "JAMES",
  "start_date": "15062022",
  "min_employees": 1,
  "max_employees": 2
}
```

**Success (200):**
```json
{
  "status": 200,
  "message": "course added successfully",
  "data": {
    "success": {
      "course_id": "OFFERING-JAVA-JAMES"
    }
  }
}
```

### 2. Register for Course

**`POST /add/register/:course_id`**

```json
{
  "employee_name": "ANDY",
  "email": "ANDY@GMAIL.COM"
}
```

**Success (200):**
```json
{
  "status": 200,
  "message": "successfully registered for OFFERING-JAVA-JAMES",
  "data": {
    "success": {
      "registration_id": "ANDY-OFFERING-JAVA-JAMES",
      "status": "ACCEPTED"
    }
  }
}
```

### 3. Allot Course

**`POST /allot/:course_id`**

No request body. Returns sorted list of all registrations with course details.

**Success (200):**
```json
{
  "status": 200,
  "message": "successfully allotted course to registered employees",
  "data": {
    "success": [
      {
        "registration_id": "ANDY-OFFERING-JAVA-JAMES",
        "email": "ANDY@GMAIL.COM",
        "employee_name": "ANDY",
        "course_id": "OFFERING-JAVA-JAMES",
        "course_name": "JAVA",
        "instructor": "JAMES",
        "start_date": "15062022",
        "status": "CONFIRMED"
      }
    ]
  }
}
```

### 4. Cancel Registration

**`POST /cancel/:registration_id`**

No request body.

**Success (200) — Accepted:**
```json
{
  "status": 200,
  "message": "Cancel registration successful",
  "data": {
    "success": {
      "registration_id": "ANDY-OFFERING-JAVA-JAMES",
      "course_id": "OFFERING-JAVA-JAMES",
      "status": "CANCEL_ACCEPTED"
    }
  }
}
```

**Success (200) — Rejected (already allotted):**
```json
{
  "status": 200,
  "message": "Cancel registration unsuccessful",
  "data": {
    "success": {
      "registration_id": "ANDY-OFFERING-JAVA-JAMES",
      "course_id": "OFFERING-JAVA-JAMES",
      "status": "CANCEL_REJECTED"
    }
  }
}
```

## Architecture

```
routes/ → controllers/ → services/ → repository/ → interpreter/ → DynamoDB
```

Each layer communicates only with the layer directly below it — no layer skipping.

| Layer          | Responsibility                                                    |
| -------------- | ----------------------------------------------------------------- |
| **routes/**    | Maps HTTP method + path to controller                             |
| **controllers/** | Validates input, calls service, formats HTTP response           |
| **services/**  | Business rules (capacity, uniqueness, allotment thresholds)       |
| **repository/** | DynamoDB access patterns, PK/SK knowledge                        |
| **interpreter/** | AWS SDK wrapper — one file per DynamoDB operation                |

## DynamoDB Single-Table Design

| Record Type     | PK                                | SK                              |
| --------------- | --------------------------------- | ------------------------------- |
| Course Offering | `OFFERING#OFFERING-JAVA-JAMES`    | `METADATA`                      |
| Registration    | `OFFERING#OFFERING-JAVA-JAMES`    | `REG#ANDY-OFFERING-JAVA-JAMES`  |

## License

ISC