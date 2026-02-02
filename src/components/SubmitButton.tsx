"use client";
import { ReactNode } from "react";
type Props = {
  children: ReactNode;
  pendingText: string;
  isPending?: boolean;
};
function SubmitButton({ children, pendingText, isPending = false }: Props) {
  return (
    <div className="grid grid-cols-1 items-end">
      <button type="submit" className="bg-gray-500 text-white font-bold py-2 px-4 m-2 rounded hover:bg-gray-700 cursor-pointer" disabled={isPending}>
        {isPending ? pendingText : children}
      </button>
    </div>
  );
}
export default SubmitButton;