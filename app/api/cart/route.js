import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Cart } from '@/models';
import { resolveProductObjectId } from '@/lib/resolveProduct';

export const dynamic = 'force-dynamic';

const CART_POPULATE = {
  path: 'items.product',
  populate: { path: 'category', select: 'name nameBn slug' },
};

export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ cart: { items: [] } });
    }

    let cart = await Cart.findOne({ sessionId }).populate(CART_POPULATE);

    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
      cart = await cart.populate(CART_POPULATE);
    }

    return NextResponse.json({ cart });
  } catch (error) {
    console.error('Cart GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();

    const data = await request.json();
    const { productId, quantity = 1, sessionId } = data;

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    const objectId = await resolveProductObjectId(productId);
    if (!objectId) {
      return NextResponse.json({ error: 'Invalid or unknown product' }, { status: 400 });
    }

    let cart = await Cart.findOne({ sessionId });
    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === objectId.toString()
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: objectId, quantity });
    }

    await cart.save();
    await cart.populate(CART_POPULATE);

    return NextResponse.json({ cart, message: 'Product added to cart' });
  } catch (error) {
    console.error('Cart POST error:', error);
    return NextResponse.json(
      { error: 'Failed to add to cart: ' + error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    await dbConnect();

    const data = await request.json();
    const { productId, quantity, sessionId } = data;

    const objectId = await resolveProductObjectId(productId);
    if (!objectId) {
      return NextResponse.json({ error: 'Invalid product ID' }, { status: 400 });
    }

    const cart = await Cart.findOne({ sessionId });
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === objectId.toString()
    );

    if (item) {
      if (quantity <= 0) {
        cart.items = cart.items.filter(
          (item) => item.product.toString() !== objectId.toString()
        );
      } else {
        item.quantity = quantity;
      }
    }

    await cart.save();
    await cart.populate(CART_POPULATE);

    return NextResponse.json({ cart });
  } catch (error) {
    console.error('Cart PUT error:', error);
    return NextResponse.json(
      { error: 'Failed to update cart' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const sessionId = searchParams.get('sessionId');

    const cart = await Cart.findOne({ sessionId });
    if (!cart) {
      return NextResponse.json({ message: 'Cart is empty' });
    }

    if (productId) {
      const objectId = await resolveProductObjectId(productId);
      const targetStr = objectId ? objectId.toString() : productId;
      cart.items = cart.items.filter(
        (item) => item.product.toString() !== targetStr
      );
    } else {
      cart.items = [];
    }

    await cart.save();
    await cart.populate(CART_POPULATE);

    return NextResponse.json({ cart, message: 'Item removed from cart' });
  } catch (error) {
    console.error('Cart DELETE error:', error);
    return NextResponse.json(
      { error: 'Failed to remove from cart' },
      { status: 500 }
    );
  }
}
