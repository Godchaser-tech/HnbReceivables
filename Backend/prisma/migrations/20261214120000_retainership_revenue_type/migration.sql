-- Retainership consumption reports (company/retainer bills) as a third revenue type.
ALTER TYPE "RevenueType" ADD VALUE IF NOT EXISTS 'RETAINERSHIP';
