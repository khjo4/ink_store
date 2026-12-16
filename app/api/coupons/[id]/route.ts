import { NextRequest, NextResponse } from 'next/server';
import { getCouponById, getCouponByCode, updateCoupon, deleteCoupon } from '@/lib/db';

function sameCouponId(a: unknown, b: unknown): boolean {
  return String(a ?? '') === String(b ?? '');
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const coupon = await getCouponById(id);

    if (!coupon) {
      return NextResponse.json(
        { error: 'الكوبون غير موجود' },
        { status: 404 }
      );
    }

    return NextResponse.json(coupon);
  } catch (error) {
    console.error('Error fetching coupon:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في جلب الكوبون' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const code = typeof body.code === 'string' ? body.code.trim() : '';
    const type = body.type === 'percentage' ? 'percentage' : body.type === 'fixed' ? 'fixed' : '';
    const value = Number(body.value);

    const existingCoupon = await getCouponById(id);
    if (!existingCoupon) {
      return NextResponse.json(
        { error: 'الكوبون غير موجود' },
        { status: 404 }
      );
    }

    if (!code || !type || Number.isNaN(value)) {
      return NextResponse.json(
        { error: 'الكود ونوع الخصم والقيمة حقول مطلوبة' },
        { status: 400 }
      );
    }

    if (type === 'percentage' && (value <= 0 || value > 100)) {
      return NextResponse.json(
        { error: 'نسبة الخصم يجب أن تكون بين 1 و 100' },
        { status: 400 }
      );
    }
    if (type === 'fixed' && value <= 0) {
      return NextResponse.json(
        { error: 'قيمة الخصم يجب أن تكون أكبر من 0' },
        { status: 400 }
      );
    }

    const couponWithSameCode = await getCouponByCode(code);
    if (couponWithSameCode && !sameCouponId(couponWithSameCode.id, id)) {
      return NextResponse.json(
        { error: 'كود الخصم موجود بالفعل' },
        { status: 400 }
      );
    }

    await updateCoupon(String(id), {
      code,
      type,
      value,
      minPurchase: Number(body.minPurchase) || 0,
      maxUses: Number(body.maxUses) || 0,
      active: body.active !== false && body.active !== 0,
      expiresAt: body.expiresAt || null,
    });

    const updatedCoupon = await getCouponById(id);
    return NextResponse.json({ success: true, coupon: updatedCoupon });
  } catch (error: any) {
    console.error('Error updating coupon:', error);
    return NextResponse.json(
      {
        error: 'حدث خطأ في تحديث الكوبون',
        detail: String(error?.sqlMessage || error?.message || 'unknown'),
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existingCoupon = await getCouponById(id);
    if (!existingCoupon) {
      return NextResponse.json(
        { error: 'الكوبون غير موجود' },
        { status: 404 }
      );
    }

    await deleteCoupon(String(id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting coupon:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في حذف الكوبون' },
      { status: 500 }
    );
  }
}
