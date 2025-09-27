"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, CheckCircle, XCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Product } from "@/lib/products";
import { useCallback } from "react";

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
  onToggleOutOfStock: (product: Product) => void;
}

export function ProductList({
  products,
  onEdit,
  onDelete,
  onToggleOutOfStock,
}: ProductListProps) {
  const handleEdit = useCallback((product: Product) => (e: Event) => {
    e.preventDefault();
    onEdit(product);
  }, [onEdit]);

  const handleDelete = useCallback((productId: string) => (e: Event) => {
    e.preventDefault();
    onDelete(productId);
  }, [onDelete]);

  const handleToggleStock = useCallback((product: Product) => (e: Event) => {
    e.preventDefault();
    onToggleOutOfStock(product);
  }, [onToggleOutOfStock]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Products</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Price</TableHead>
              <TableHead className="hidden md:table-cell">Stock</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt={product.name}
                    className="aspect-square rounded-md object-cover"
                    height={64}
                    src={product.image || "/placeholder.svg"}
                    width={64}
                  />
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>
                  <Badge variant={product.isOutOfStock ? "destructive" : "default"}>
                    {product.isOutOfStock ? "Out of Stock" : "In Stock"}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  ₦{product.price.toLocaleString()}
                </TableCell>
                <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={handleEdit(product)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={handleToggleStock(product)}>
                        {product.isOutOfStock ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark as In Stock
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 mr-2" />
                            Mark as Out of Stock
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={handleDelete(product.id)}
                        className="text-destructive"
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}