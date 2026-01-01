# M Shafique & Associates - Architectural Designer

**Bachelor of Science (Information Technology)**  
**Session: 2022-2025 Spring**

**Submitted By:**

| Student Name | Roll Number |
|-------------|-------------|
| Muhammad Usman | 2243675 |
| Kainat Murtaza | 2241210 |

**SUPERVISOR**  
Dr. Fahad

---

**DEPARTMENT OF COMPUTER SCIENCE**  
**NATIONAL COLLEGE OF BUSINESS ADMINISTRATION & ECONOMICS**

---

# PROJECT

**Submitted in Partial Fulfillment of the Requirements for the Degree of**

**Bachelor of Science (Information Technology)**

**At the**  
**National College of Business Administration & Economics**

**By**

| Student Name | Registration |
|-------------|--------------|
| Muhammad Usman | 2243675 |
| Kainat Murtaza | 2241210 |

**Supervisor**  
Dr. Fahad

**Head of Department**  
Department of Computer Science

---

# DECLARATION

It is declared that this is an original piece of my own work, except where otherwise acknowledged in text and references. This work has not been submitted in any form for another degree or diploma at any university or other institution for tertiary education and shall not be submitted by me in future for obtaining any degree from this or any other University or Institution. I am responsible if I do not meet the deadline.

**Signature:** ______________________  
**Name:** ______________________  
**Registration No.:** ______________________

---

# DEDICATION

I dedicate my work to my respectable Parents, Teachers and my loving Brothers Sisters and for their cooperation and support to achieve this goal.

---

# CERTIFICATION OF APPROVAL

- **Supervisor** ___________________
- **Co-Supervisor (if any)** ___________________
- **Project Coordinator** ___________________
- **Head of Department** ___________________

---

# ACKNOWLEDGEMENT

In the name of Allah Almighty, Most Gracious, Most Merciful

First of all, I am thankful to Allah Almighty, the most beneficial and merciful who gave me the courage and guidance to complete my project. I offer my special praise for our beloved Holy Prophet Hazrat Muhammad (S.A.W) who is the symbol of knowledge and guidance of humanity as a whole. I like to express my special thanks of gratitude to my supervisor Dr. Fahad for his support. His steadfast support of this project was greatly needed and deeply appreciated. Last but not least, no acknowledgement could ever express our obligations to our loving parents for their love, affection, amiable, advices and prayers for my success.

---

# TABLE OF CONTENTS

**Chapter 1: Introduction**
- 1.1 Background
- 1.2 Problem Statement
- 1.3 Objectives
- 1.4 Scope
- 1.5 Justification

**Chapter 2: Literature Review**
- 2.1 Overview
- 2.2 Comparing Existing Solutions
- 2.3 Gap in the Market
- 2.4 Contribution of This Project

**Chapter 3: System Design**
- 3.1 System Design Overview
- 3.2 System Components
- 3.3 Use Case Diagram
- 3.4 Entity Relationship Diagram (ERD)

**References**

---

# CHAPTER 1
## INTRODUCTION

### 1.1 Background

M Shafique & Associates is a professional architectural design and construction firm offering comprehensive services from architectural design planning to house construction and project management consultancy. The firm is committed to delivering quality work and ensuring customer satisfaction through innovative design solutions, vigilant supervision, and expert construction services.

In today's digital era, having a robust online presence is essential for businesses to reach potential clients, showcase their portfolio, and manage customer interactions efficiently. This project aims to develop a modern, interactive, and professional web platform for M Shafique & Associates that serves as a comprehensive digital solution for their business operations.

The website is built using cutting-edge web technologies including Next.js, React, TypeScript, and integrates with modern content management systems and databases to provide a seamless user experience for both clients and administrators.

### 1.2 Problem Statement

The firm previously lacked a comprehensive digital platform, which created several challenges:

- **No centralized digital presence**: The firm had no unified online platform where clients could:
  - View previously completed architectural projects and designs
  - Explore the firm's portfolio of work
  - Understand the detailed services offered (architectural design, construction supervision, project management)
  - Submit inquiries and contact requests easily
  - Access company information, team details, and blog content

- **Inefficient communication**: Client inquiries and contact requests were handled through traditional methods (phone, email), making it difficult to:
  - Track and manage customer inquiries systematically
  - Respond to clients promptly
  - Maintain a record of all communications
  - Filter and prioritize inquiries based on status

- **Limited content management**: Without a content management system, updating website content required technical expertise, making it difficult to:
  - Add new projects to the portfolio
  - Update service descriptions
  - Publish blog posts and articles
  - Manage team member information

- **No administrative dashboard**: There was no centralized system for administrators to:
  - View and manage contact form submissions
  - Track inquiry status (new, read, replied, archived)
  - Send email replies directly from the system
  - Monitor and analyze customer interactions

This gap in digital infrastructure made it challenging for the firm to grow their business, connect with new clients, and maintain efficient customer relationship management.

### 1.3 Objectives

The primary objectives of this project are:

1. **Develop a Modern Web Platform**
   - Create a responsive, user-friendly website using Next.js 13.4.3 with App Router
   - Implement modern UI/UX design with Tailwind CSS and Framer Motion animations
   - Ensure cross-browser compatibility and mobile responsiveness

2. **Showcase Company Portfolio**
   - Display completed architectural projects with detailed descriptions and images
   - Present services offered (architectural design, construction supervision, project management consultancy)
   - Showcase team members and their expertise
   - Feature client testimonials and company achievements

3. **Implement Content Management System**
   - Integrate Sanity CMS for dynamic content management
   - Enable non-technical users to update website content
   - Support multiple content types: projects, services, team members, blogs, FAQs

4. **Create Contact Management System**
   - Develop a contact form with validation and duplicate submission prevention
   - Store contact submissions in PostgreSQL database
   - Implement email notifications for new submissions
   - Create an admin panel for managing submissions

5. **Build Administrative Dashboard**
   - Provide admin interface for viewing all contact submissions
   - Enable status tracking (new, read, replied, archived)
   - Allow sending email replies directly from the dashboard
   - Support filtering and searching submissions

6. **Ensure Security and Performance**
   - Implement secure database connections
   - Validate all user inputs
   - Optimize website performance and SEO
   - Ensure data privacy and protection

### 1.4 Scope

The system supports two main types of users:

**1. Public Users (Clients/Visitors)**
- Browse homepage with hero section, services overview, and featured projects
- View detailed information about company services
- Explore project portfolio with individual project pages
- Read blog posts and articles
- View team member profiles
- Access FAQ section
- Submit contact inquiries through contact form
- View client testimonials
- Access company information and contact details
- Use WhatsApp integration for quick contact

**2. Administrators**
- Access admin dashboard at `/admin` route
- View all contact form submissions in a card-based layout
- Filter submissions by status (all, new, read, replied, archived)
- Update submission status (mark as read, archive)
- Send email replies to submissions directly from the dashboard
- View reply history for each submission
- Delete unwanted submissions
- Manage content through Sanity Studio CMS

**Technical Scope:**
- Frontend: Next.js 13.4.3, React 18.2.0, TypeScript 5.2.2, Tailwind CSS 3.3.2
- Backend: Next.js API Routes, PostgreSQL (Neon DB)
- Content Management: Sanity CMS 3.8.3
- Email Service: Nodemailer 6.9.2
- Additional Features: Animations (Framer Motion, Anime.js), Form validation (Formik, Zod)

**Out of Scope:**
- User authentication and registration system for public users
- Payment processing
- Online appointment booking system
- Real-time chat functionality
- Multi-language support
- Mobile application

### 1.5 Justification

This platform provides significant value to M Shafique & Associates:

1. **Enhanced Business Visibility**: A professional website increases the firm's online presence, making it easier for potential clients to discover their services and view their portfolio.

2. **Improved Customer Experience**: Clients can easily browse projects, read about services, and submit inquiries at their convenience, improving overall customer satisfaction.

3. **Efficient Inquiry Management**: The admin panel streamlines the process of managing customer inquiries, tracking their status, and responding promptly, leading to better customer service.

4. **Content Flexibility**: Integration with Sanity CMS allows non-technical staff to update website content without requiring developer assistance, reducing maintenance costs.

5. **Professional Credibility**: A modern, well-designed website enhances the firm's professional image and credibility in the market.

6. **Data-Driven Insights**: The system maintains records of all contact submissions, enabling the firm to analyze customer inquiries and improve their services.

7. **Scalability**: The modern tech stack ensures the platform can handle growth and future enhancements.

8. **Cost-Effective Solution**: By automating inquiry management and content updates, the system reduces manual work and operational costs.

This comprehensive digital solution positions M Shafique & Associates as a modern, technology-forward firm while significantly improving their ability to attract and serve clients effectively.

---

# CHAPTER 2
## LITERATURE REVIEW

### 2.1 Overview

The architectural and construction industry has seen significant digital transformation in recent years. Various platforms and websites have emerged to serve different aspects of this industry, from architectural design showcases to real estate listings and construction company websites. This literature review examines existing solutions in the market, identifies their strengths and limitations, and highlights the gap that this project aims to fill.

### 2.2 Comparing Existing Solutions

#### 2.2.1 Faisal Rasool – Architectural Designer

Faisal Rasool is a well-known architectural designer recognized for his classical and modern residential designs. His website showcases several completed projects and design samples. However, there are several limitations in terms of modern digital functionality:

- **Lack of an online booking system**: Clients cannot book consultations or appointments directly through the website
- **No real-time customer interaction tools**: The website lacks features such as live chat or online appointment scheduling
- **No integrated project tracking system**: There is no system for tracking ongoing construction or design work
- **Limited contact management**: Contact forms may not have advanced features for managing and tracking inquiries
- **Static content management**: Content updates likely require technical expertise

#### 2.2.2 Zameen.com – Real Estate Portal

Zameen.com is Pakistan's largest real estate platform with thousands of property listings. It connects buyers, sellers, and agents efficiently. However:

- **Focused exclusively on property listings**: The platform is designed primarily for property sales and rentals
- **No architectural design services**: It does not offer architectural design or construction services
- **No option for personalized consultations**: There is no system for booking consultations with architects or engineers
- **Limited service integration**: The platform does not combine design, construction, and project management services

#### 2.2.3 Construction Company Websites (Astral Constructors, King Crete, Shahid Builders)

Various construction company websites in Pakistan provide information about their services and projects. Common characteristics include:

- **Basic portfolio display**: Most showcase completed projects with images and descriptions
- **Contact forms**: Basic contact forms for inquiries
- **Service descriptions**: Information about construction services offered
- **Limited interactivity**: Most lack advanced features like admin dashboards, inquiry management, or content management systems
- **Static content**: Content updates often require developer intervention

#### 2.2.4 Architectural Design Platforms (ArcoDesk, Archi-Cubes, Mak Architect)

Specialized architectural design platforms focus on showcasing design work:

- **Portfolio-focused**: Emphasis on displaying design projects and concepts
- **Limited construction integration**: Most do not integrate construction services
- **Basic contact systems**: Simple contact forms without advanced management features
- **No unified service platform**: Services are often presented separately without integration

### 2.3 Gap in the Market

There is a clear gap in the market for an all-in-one platform that provides comprehensive architectural and construction services with modern digital features. Existing solutions typically focus on one aspect:

1. **Fragmented Services**: Most platforms either focus on architectural design OR construction OR real estate listings, but rarely combine all services in one integrated platform.

2. **Limited Administrative Tools**: Most websites lack sophisticated admin panels for managing customer inquiries, tracking communication, and maintaining records.

3. **Static Content Management**: Many websites require technical expertise to update content, making it difficult for non-technical staff to maintain the website.

4. **Basic Contact Management**: Contact forms often lack features for:
   - Tracking inquiry status
   - Managing replies
   - Filtering and organizing submissions
   - Preventing duplicate submissions
   - Maintaining communication history

5. **Limited Integration**: Most platforms do not integrate:
   - Content Management Systems (CMS) for easy content updates
   - Advanced database systems for data management
   - Email notification systems
   - Admin dashboards for business operations

6. **Outdated Technology**: Many existing solutions use older technologies that may not provide:
   - Optimal performance
   - Modern user experience
   - Mobile responsiveness
   - SEO optimization

### 2.4 Contribution of This Project

The website developed under this project, "M Shafique & Associates – Architectural Designer," is designed specifically to fill these gaps by combining multiple services and modern features into a unified platform. It offers:

1. **Comprehensive Service Integration**:
   - Complete architectural design solutions with portfolio showcase
   - Construction supervision services information
   - Project management consultancy details
   - All services presented in one cohesive platform

2. **Advanced Content Management**:
   - Sanity CMS integration for dynamic content management
   - Non-technical users can update projects, services, team information, and blog posts
   - Real-time content updates without code deployment

3. **Sophisticated Contact Management System**:
   - Contact form with validation and duplicate submission prevention
   - PostgreSQL database for secure data storage
   - Email notifications for new submissions
   - Status tracking (new, read, replied, archived)

4. **Professional Admin Dashboard**:
   - Centralized interface for managing all contact submissions
   - Filter submissions by status
   - Send email replies directly from the dashboard
   - View complete reply history
   - Delete and archive functionality

5. **Modern Technology Stack**:
   - Next.js 13.4.3 with App Router for optimal performance
   - TypeScript for type safety and code quality
   - React 18.2.0 for modern UI components
   - Tailwind CSS for responsive design
   - PostgreSQL for reliable data storage
   - Sanity CMS for flexible content management

6. **Enhanced User Experience**:
   - Responsive design for all devices
   - Smooth animations and transitions
   - Fast page loads and optimal performance
   - SEO optimization for better search visibility
   - WhatsApp integration for quick contact

7. **Security and Reliability**:
   - Secure database connections
   - Input validation and sanitization
   - Duplicate submission prevention
   - Error handling and logging

This comprehensive and user-centric approach distinguishes the project from existing platforms, offering a more connected and convenient experience to clients who are looking for a complete architectural and construction solution in one place, while providing administrators with powerful tools to manage their business operations efficiently.

---

# CHAPTER 3
## SYSTEM DESIGN

### 3.1 System Design Overview

The system follows a modern three-tier architecture optimized for performance, scalability, and maintainability:

**Frontend Layer:**
- Developed using Next.js 13.4.3 with App Router architecture
- React 18.2.0 for building interactive user interfaces
- TypeScript 5.2.2 for type safety and enhanced developer experience
- Tailwind CSS 3.3.2 for responsive and modern styling
- Framer Motion 10.16.2 for smooth animations and transitions
- Client-side form validation using Formik and Zod

**Backend Layer:**
- Next.js API Routes for serverless API endpoints
- Server-side rendering (SSR) and static site generation (SSG) for optimal performance
- RESTful API design for contact form and admin operations
- Server-side validation and error handling

**Data Layer:**
- PostgreSQL database (Neon DB) for storing contact submissions and replies
- Sanity CMS for managing dynamic content (projects, services, team, blogs, FAQs)
- Environment-based configuration for secure credential management

**Integration Layer:**
- Nodemailer for email notifications and replies
- Sanity Client for fetching CMS content
- WhatsApp integration for quick contact

### 3.2 System Components

#### 3.2.1 Client Interface Components

**Homepage Components:**
- **Hero Section**: Main landing area with company branding and call-to-action
- **Experience Banner**: Displays company statistics and achievements
- **About Section**: Company information and mission
- **Services Section**: Overview of services offered
- **Projects Section**: Featured projects showcase
- **Team Section**: Team member profiles
- **Clients Section**: Client testimonials and logo carousel
- **Contact Section**: Contact form and company contact information

**Page Components:**
- **Services Page**: Detailed service descriptions
- **Projects Page**: Complete project portfolio with filtering
- **Project Detail Page**: Individual project pages with images and descriptions
- **Team Page**: Detailed team member profiles
- **Blog Page**: Blog post listings with categories
- **Blog Detail Page**: Individual blog post pages
- **Contact Page**: Enhanced contact form with validation
- **Admin Page**: Administrative dashboard for managing submissions

#### 3.2.2 Admin Dashboard Components

**AdminPanel Component:**
- Main dashboard interface
- Submission filtering by status
- Card-based layout for submissions
- Real-time status updates

**SubmissionCard Component:**
- Displays individual submission details
- Status indicators
- Action buttons (Mark as Read, Reply, Archive, Delete)
- Reply history display

**ReplyModal Component:**
- Modal interface for composing replies
- Email composition form
- Reply history display
- Email sending functionality

#### 3.2.3 API Components

**Contact API (`/api/contact`):**
- POST endpoint for submitting contact forms
- Input validation and sanitization
- Duplicate submission prevention
- Database insertion
- Email notification sending

**Admin API (`/api/admin/submissions`):**
- GET endpoint for retrieving submissions
- Query parameter filtering by status
- Returns formatted submission data with replies

**Admin Reply API (`/api/admin/reply`):**
- POST endpoint for sending email replies
- Updates submission status to "replied"
- Saves reply to database
- Sends email via Nodemailer

**Admin Update Status API (`/api/admin/update-status`):**
- PATCH endpoint for updating submission status
- Supports status transitions (new → read → replied → archived)

**Admin Delete API (`/api/admin/delete`):**
- DELETE endpoint for removing submissions
- Cascading delete of associated replies

#### 3.2.4 Database Components

**Database Schema:**

**contact_submissions Table:**
- `id`: SERIAL PRIMARY KEY
- `name`: VARCHAR(255) NOT NULL
- `email`: VARCHAR(255) NOT NULL
- `phone`: VARCHAR(50)
- `subject`: VARCHAR(500) NOT NULL
- `message`: TEXT NOT NULL
- `status`: VARCHAR(50) DEFAULT 'new'
- `submitted_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `read_at`: TIMESTAMP
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `updated_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP

**contact_replies Table:**
- `id`: SERIAL PRIMARY KEY
- `submission_id`: INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE
- `message`: TEXT NOT NULL
- `sent_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `sent_by`: VARCHAR(255) DEFAULT 'Admin'

**Database Initialization:**
- Automatic table creation on first API request
- Index creation for optimized queries
- Connection pooling for performance

#### 3.2.5 Content Management Components

**Sanity CMS Schemas:**
- **Projects Schema**: Project portfolio with images, descriptions, and metadata
- **Services Schema**: Service descriptions and details
- **Team Schema**: Team member profiles with images and roles
- **Blogs Schema**: Blog posts with categories, authors, and content
- **Blog Types Schema**: Blog categories and classifications
- **Blog Writers Schema**: Author information
- **Clients Schema**: Client testimonials and information
- **FAQ Schema**: Frequently asked questions
- **About Us Schema**: Company information
- **Experience Schema**: Company statistics and achievements
- **Contact Submissions Schema**: Read-only view of submissions

### 3.3 Use Case Diagram

```
[Public User/Client]
    |
    |---> (View Homepage)
    |---> (Browse Projects)
    |---> (View Project Details)
    |---> (View Services)
    |---> (View Team Members)
    |---> (Read Blog Posts)
    |---> (View FAQs)
    |---> (Submit Contact Form)
    |---> (View Company Information)
    |
[Administrator]
    |
    |---> (Access Admin Dashboard)
    |---> (View All Submissions)
    |---> (Filter Submissions by Status)
    |---> (View Submission Details)
    |---> (Mark Submission as Read)
    |---> (Send Email Reply)
    |---> (View Reply History)
    |---> (Archive Submission)
    |---> (Delete Submission)
    |---> (Manage Content via Sanity CMS)
    |---> (Add/Edit Projects)
    |---> (Add/Edit Services)
    |---> (Add/Edit Team Members)
    |---> (Add/Edit Blog Posts)
```

**Use Case Descriptions:**

1. **View Homepage**: Public users can view the homepage with all sections including hero, services, projects, team, and contact.

2. **Browse Projects**: Users can view the complete project portfolio with filtering options.

3. **View Project Details**: Users can click on individual projects to view detailed information and images.

4. **Submit Contact Form**: Users can fill out and submit the contact form with validation. The system prevents duplicate submissions.

5. **Access Admin Dashboard**: Administrators can access the admin panel to manage submissions.

6. **View All Submissions**: Administrators can see all contact form submissions in a card-based layout.

7. **Filter Submissions**: Administrators can filter submissions by status (all, new, read, replied, archived).

8. **Send Email Reply**: Administrators can compose and send email replies directly from the dashboard.

9. **Manage Content**: Administrators can manage website content through Sanity Studio CMS without code changes.

### 3.4 Entity Relationship Diagram (ERD)

```
┌─────────────────────────┐
│   contact_submissions   │
├─────────────────────────┤
│ PK id (SERIAL)          │
│    name (VARCHAR)       │
│    email (VARCHAR)      │
│    phone (VARCHAR)      │
│    subject (VARCHAR)    │
│    message (TEXT)       │
│    status (VARCHAR)     │
│    submitted_at (TS)    │
│    read_at (TS)         │
│    created_at (TS)      │
│    updated_at (TS)      │
└─────────────────────────┘
           │
           │ 1
           │
           │ *
           │
┌─────────────────────────┐
│    contact_replies      │
├─────────────────────────┤
│ PK id (SERIAL)          │
│ FK submission_id (INT)  │──┐
│    message (TEXT)       │  │
│    sent_at (TS)         │  │
│    sent_by (VARCHAR)    │  │
└─────────────────────────┘  │
                             │
                             │ References
                             │
                             │
┌─────────────────────────┐  │
│   Sanity CMS Content    │  │
├─────────────────────────┤  │
│ Projects                │  │
│ Services                │  │
│ Team Members            │  │
│ Blogs                   │  │
│ FAQs                    │  │
│ Clients                 │  │
│ About Us                │  │
│ Experience              │  │
└─────────────────────────┘  │
                             │
                             │
                             │
                    (One-to-Many Relationship)
                    One submission can have many replies
```

**Relationship Description:**

- **contact_submissions** to **contact_replies**: One-to-Many relationship
  - One contact submission can have multiple replies
  - Foreign key: `submission_id` in `contact_replies` references `id` in `contact_submissions`
  - Cascade delete: When a submission is deleted, all associated replies are automatically deleted

**Sanity CMS Content:**
- Managed separately through Sanity CMS
- Content fetched via API calls
- No direct database relationship with PostgreSQL tables
- Content types include: Projects, Services, Team, Blogs, FAQs, Clients, About Us, Experience

**Database Indexes:**
- Index on `contact_submissions.status` for efficient filtering
- Index on `contact_submissions.submitted_at` for sorting
- Index on `contact_replies.submission_id` for join operations

---

# REFERENCES

1. https://www.astralconstructors.com
2. https://www.kingcrete.com
3. https://shahidbuilders.com.pk
4. https://www.constructioncompanylahore.com
5. https://www.gloriousbuilders.com
6. https://www.tameerkaro.com
7. https://www.hassancc.com
8. https://www.hcs.com.pk
9. https://www.ameradnan.com
10. https://talhashahidarchitects.com
11. https://www.arcodesk.com
12. https://www.archi-cubes.com
13. https://makarchitect.com
14. https://galleriadesigns.com.pk
15. https://naksha.com.pk
16. https://www.faisalrasul.com
17. https://www.zameen.com
18. https://www.graana.com
19. https://www.ilaan.com
20. Next.js Documentation - https://nextjs.org/docs
21. React Documentation - https://react.dev
22. TypeScript Documentation - https://www.typescriptlang.org/docs
23. Sanity CMS Documentation - https://www.sanity.io/docs
24. PostgreSQL Documentation - https://www.postgresql.org/docs
25. Tailwind CSS Documentation - https://tailwindcss.com/docs
26. Framer Motion Documentation - https://www.framer.com/motion

---

**END OF DOCUMENTATION**

