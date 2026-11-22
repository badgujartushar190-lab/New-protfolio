import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { enquirySchema } from '../validation/schemas';
import { sendEnquiryNotification } from '../services/emailService';

/**
 * Public: POST /api/enquiries
 * Rate limited by enquiryLimiter
 */
export async function createEnquiry(req: Request, res: Response) {
  try {
    const validated = enquirySchema.parse(req.body);

    const enquiry = await prisma.enquiry.create({
      data: {
        name: validated.name,
        email: validated.email,
        phone: validated.phone || null,
        project_type: validated.project_type,
        budget: validated.budget || null,
        message: validated.message,
        status: 'new'
      }
    });

    // Send async email notification
    sendEnquiryNotification({
      name: validated.name,
      email: validated.email,
      phone: validated.phone,
      projectType: validated.project_type,
      budget: validated.budget,
      message: validated.message
    }).catch(err => console.error('Notification error:', err));

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your project enquiry has been submitted. Tushar will contact you shortly.',
      data: {
        id: enquiry.id,
        createdAt: enquiry.created_at
      }
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid project enquiry details.',
        errors: error.errors
      });
    }
    console.error('Error submitting enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit enquiry. Please reach out via WhatsApp or email directly.'
    });
  }
}

/**
 * Admin: GET /api/admin/enquiries
 */
export async function getEnquiries(req: Request, res: Response) {
  try {
    const { status } = req.query;

    const where: any = {};
    if (status && status !== 'all') {
      where.status = String(status);
    }

    const enquiries = await prisma.enquiry.findMany({
      where,
      orderBy: { created_at: 'desc' }
    });

    return res.json({
      success: true,
      count: enquiries.length,
      data: enquiries
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve enquiries',
      error: error.message
    });
  }
}

/**
 * Admin: PATCH /api/admin/enquiries/:id
 */
export async function updateEnquiryStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;

    const validStatuses = ['new', 'in_review', 'replied', 'archived'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const updated = await prisma.enquiry.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(admin_notes !== undefined && { admin_notes })
      }
    });

    return res.json({
      success: true,
      message: 'Enquiry updated successfully',
      data: updated
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

/**
 * Admin: DELETE /api/admin/enquiries/:id
 */
export async function deleteEnquiry(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.enquiry.delete({ where: { id } });

    return res.json({
      success: true,
      message: 'Enquiry deleted successfully'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
