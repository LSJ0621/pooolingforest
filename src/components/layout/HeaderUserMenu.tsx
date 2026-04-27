"use client";

import { ChevronDown, LogOut, Settings, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** Mock 현재 사용자 — Phase B 단계에서 정적 사용자 정보 */
const CURRENT_USER = {
  name: "김민지",
  role: "회계팀장",
  initial: "민",
};

export function HeaderUserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="사용자 메뉴"
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors",
          "hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700",
        )}
      >
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-sky-100 text-xs font-medium text-sky-700">
            {CURRENT_USER.initial}
          </AvatarFallback>
        </Avatar>
        <span className="hidden flex-col items-start text-xs leading-tight sm:flex">
          <span className="font-medium text-slate-900">{CURRENT_USER.name}</span>
          <span className="text-slate-500">{CURRENT_USER.role}</span>
        </span>
        <ChevronDown size={14} className="text-slate-500" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="text-xs font-normal text-slate-500">
          {CURRENT_USER.name} · {CURRENT_USER.role}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer">
          <UserRound size={14} aria-hidden />
          <span>프로필</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <Settings size={14} aria-hidden />
          <span>설정</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer">
          <LogOut size={14} aria-hidden />
          <span>로그아웃</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
