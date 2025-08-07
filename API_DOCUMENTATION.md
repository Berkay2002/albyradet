# Albyrådet API Documentation

## Email-Only Membership Application System

This document describes the simplified, lightweight membership application API built with Next.js API routes. The system has been redesigned as an email-only solution, removing database dependencies for faster deployment and reduced infrastructure requirements.

### Architecture Overview

**Selected Architecture**: Email-Only Next.js API Routes

**Key Design Principles**:
- **Lightweight**: No database dependencies - pure email delivery
- **Simple**: Single API endpoint with clear responsibility
- **Fast**: Instant deployment without database setup
- **Reliable**: Direct SMTP delivery with comprehensive error handling
- **Cost-Effective**: Minimal infrastructure requirements

**Benefits**:
- **Zero Database Setup**: No MongoDB installation or management required
- **Faster Deployment**: Deploy anywhere Next.js runs without additional services
- **Lower Costs**: No database hosting fees or connection limits
- **Simplified Maintenance**: Fewer moving parts and dependencies
- **Better Performance**: No database queries or connection overhead
- **Enhanced Reliability**: Fewer failure points in the system

### API Endpoint

#### Submit Membership Application

**Endpoint**: `POST /api/bli-medlem`

**Description**: Submit a new membership application. Validates input, generates reference ID, and sends detailed notification email via SMTP.

**Request Body**:
```json
{
  "name": "string (required)",
  "personalNumber": "string (required)",
  "address": "string (required)", 
  "phone": "string (required)",
  "email": "string (required, valid email format)",
  "occupation": "string (required)",
  "howFound": "string (required)",
  "greeting": "string (optional)"
}
```

**Response Codes**:
- `200`: Success - Email sent successfully
- `400`: Validation error (missing/invalid fields)
- `500`: Server error (configuration issues)
- `503`: Service unavailable (SMTP server unreachable)

**Success Response**:
```json
{
  "message": "Ansökan har skickats!",
  "submissionId": "APP-1725724800000-x7k9m2n8q"
}
```

**Validation Error Response**:
```json
{
  "message": "Alla obligatoriska fält måste fyllas i",
  "missingFields": {
    "name": false,
    "personalNumber": true,
    "address": false,
    "phone": false,
    "email": false,
    "occupation": true,
    "howFound": false
  }
}
```

**Email Format Error Response**:
```json
{
  "message": "Ogiltig e-postadress"
}
```

**Server Error Response**:
```json
{
  "message": "Ett tekniskt fel uppstod. Försök igen senare.",
  "error": "Detailed error message (development only)"
}
```

**SMTP Service Error Response**:
```json
{
  "message": "E-postserver ej tillgänglig. Försök igen senare.",
  "submissionId": "APP-1725724800000-x7k9m2n8q"
}
```

### Reference ID System

**Format**: `APP-{timestamp}-{random}`
- **Example**: `APP-1725724800000-x7k9m2n8q`
- **Timestamp**: Unix timestamp for chronological sorting
- **Random Suffix**: 9-character alphanumeric string for uniqueness
- **Benefits**: No database dependency, naturally sortable, collision-resistant

### Environment Variables

Required environment variables in `.env.local`:

```bash
# Email Configuration (Strato SMTP)
STRATO_EMAIL=admin@albyradet.se
STRATO_EMAIL_PASSWORD=your_email_password

# Contact Configuration  
CONTACT_EMAIL=kontakt@albyradet.se
CC_EMAIL=Muhammet@albyradet.se

# Optional: Site URL for development/production context
NEXT_PUBLIC_SITE_URL=https://albyradet.se
```

### Email Configuration

**SMTP Provider**: Strato
**Connection Settings**:
- **Host**: smtp.strato.com
- **Port**: 587
- **Security**: STARTTLS (requireTLS: true)
- **Authentication**: Username/Password
- **Timeouts**: 
  - Connection: 20 seconds
  - Socket: 30 seconds

**Email Content**:
- **From**: Configured STRATO_EMAIL address
- **To**: CONTACT_EMAIL (default: kontakt@albyradet.se)
- **CC**: CC_EMAIL (default: Muhammet@albyradet.se)
- **Subject**: "Ny medlemsansökan från {name} (ID: {submissionId})"
- **Format**: Plain text with structured application data
- **Timestamp**: Swedish locale formatting for submission time

### Error Handling

The API implements comprehensive error handling across multiple layers:

#### 1. Input Validation
- **Required Fields**: All mandatory fields validated before processing
- **Email Format**: Regex validation for proper email structure
- **Response**: Detailed field-by-field validation feedback

#### 2. Configuration Validation
- **Environment Variables**: Checks for required SMTP credentials
- **Response**: Clear configuration error message for administrators

#### 3. SMTP Connection Handling
- **Pre-flight Check**: Verifies SMTP server availability before sending
- **Connection Timeout**: 20-second timeout prevents hanging requests
- **Response**: Service unavailable status with retry suggestion

#### 4. Email Delivery
- **Send Verification**: Confirms successful email transmission
- **Error Logging**: Console logging for debugging and monitoring
- **Response**: Success confirmation with submission ID

#### 5. General Exception Handling
- **Catch-All**: Handles unexpected errors gracefully
- **Development Mode**: Detailed error messages in development
- **Production Mode**: Generic error messages to prevent information leakage

### Migration Benefits

**From Database-Driven System**:

#### Advantages Gained
1. **Deployment Simplicity**: No database setup, connection strings, or schema management
2. **Infrastructure Costs**: Eliminated database hosting and connection fees
3. **Maintenance Overhead**: Reduced complexity with fewer system dependencies
4. **Performance**: Eliminated database query latency and connection pooling
5. **Scaling**: No database connection limits or concurrent query concerns
6. **Security**: Reduced attack surface without database vulnerabilities
7. **Backup Requirements**: Email delivery provides natural audit trail

#### Trade-offs Considered
1. **Data Persistence**: Applications stored in email format rather than structured database
2. **Query Capabilities**: No direct application search or filtering (handled via email management)
3. **Status Tracking**: No built-in application status management system
4. **Analytics**: Application metrics derived from email records rather than database queries

### Testing

Test the API with curl:

```bash
# Submit complete application
curl -X POST http://localhost:3000/api/bli-medlem \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Användare",
    "personalNumber": "19901234-5678",
    "address": "Testgatan 123, 12345 Stockholm",
    "phone": "070-123 45 67",
    "email": "test@example.com",
    "occupation": "Student",
    "howFound": "Vänner",
    "greeting": "Hej! Jag vill gärna bli medlem."
  }'

# Test validation error (missing fields)
curl -X POST http://localhost:3000/api/bli-medlem \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com"
  }'

# Test email validation error
curl -X POST http://localhost:3000/api/bli-medlem \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "personalNumber": "19901234-5678",
    "address": "Test Address",
    "phone": "070-123 45 67",
    "email": "invalid-email",
    "occupation": "Student",
    "howFound": "Website"
  }'
```

### Security Considerations

#### 1. Input Validation
- **Server-side Validation**: All inputs validated before processing
- **Email Format**: Regex-based email validation to prevent injection
- **Required Fields**: Comprehensive field validation prevents incomplete submissions

#### 2. Email Security
- **Environment Variables**: SMTP credentials secured in environment configuration
- **TLS Encryption**: STARTTLS ensures encrypted email transmission
- **Authentication**: Username/password authentication with SMTP server

#### 3. Error Information Disclosure
- **Production Safety**: Generic error messages prevent system information leakage
- **Development Mode**: Detailed errors available only in development environment
- **Logging**: Sensitive information excluded from console logs

#### 4. Rate Limiting Considerations
- **SMTP Limits**: Respect email provider's sending rate limits
- **Client-side**: Consider implementing client-side submission throttling
- **Server-side**: Future consideration for request rate limiting

### Deployment Guide

#### Prerequisites
1. **Next.js Environment**: Node.js runtime supporting Next.js 15.3+
2. **SMTP Access**: Valid Strato email account with SMTP permissions
3. **Environment Variables**: Properly configured email credentials

#### Deployment Steps

1. **Environment Configuration**:
```bash
# Set required environment variables
STRATO_EMAIL=your-admin@albyradet.se
STRATO_EMAIL_PASSWORD=your-secure-password
CONTACT_EMAIL=kontakt@albyradet.se
CC_EMAIL=admin@albyradet.se
```

2. **SMTP Verification**:
   - Test SMTP credentials with email provider
   - Verify smtp.strato.com:587 accessibility from deployment environment
   - Confirm STARTTLS support and authentication

3. **Application Deployment**:
   - Deploy Next.js application to hosting platform
   - No database setup required
   - No additional service dependencies

4. **Testing**:
   - Submit test application via API endpoint
   - Verify email delivery to configured recipients
   - Test error handling scenarios

#### Platform-Specific Notes

**Vercel**:
- Set environment variables in project settings
- No additional configuration required
- Automatic HTTPS and global CDN

**Railway/Render**:
- Configure environment variables in platform dashboard
- Ensure outbound SMTP port (587) access allowed

**Self-Hosted**:
- Verify firewall allows outbound SMTP connections
- Consider using process manager (PM2) for production stability

### Monitoring and Maintenance

#### Application Monitoring
- **Console Logging**: Application events logged to console for monitoring
- **Email Delivery**: Success/failure status tracked per submission
- **Error Tracking**: Failed submissions logged with error details

#### Maintenance Tasks
- **SMTP Credentials**: Periodic password rotation for email account
- **Email Monitoring**: Regular verification of email delivery functionality
- **Log Review**: Periodic review of application logs for issues

#### Performance Considerations
- **Response Time**: Typically <2 seconds for successful submissions
- **SMTP Latency**: Email delivery time depends on SMTP server performance
- **Error Recovery**: Automatic retry logic not implemented - manual resubmission required

### Future Enhancements

Potential system improvements while maintaining email-only architecture:

1. **Enhanced Reference IDs**: Include date formatting for better human readability
2. **Email Templates**: HTML email formatting for improved presentation
3. **Webhook Integration**: Optional webhook notifications for external systems
4. **Rate Limiting**: Built-in request throttling for abuse prevention
5. **Email Confirmation**: Optional confirmation emails sent to applicants
6. **Attachment Support**: Allow document uploads via email attachments