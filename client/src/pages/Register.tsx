import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const navigationTabs = [
  { id: "signup", label: "Sign Up", active: true },
  { id: "dashboard", label: "Dashboard", active: false },
  { id: "case", label: "Case", active: false },
  { id: "form", label: "Form", active: false },
];

const bottomNavItems = [
  {
    icon: "/figmaAssets/iconify-icon-1.svg",
    label: "Home",
    active: true,
  },
  {
    icon: "/figmaAssets/iconify-icon-3.svg",
    label: "Cases",
    active: false,
  },
  {
    icon: "/figmaAssets/iconify-icon-2.svg",
    label: "Assistant",
    active: false,
  },
  {
    icon: "/figmaAssets/iconify-icon.svg",
    label: "Profile",
    active: false,
  },
];

export const Register = (): JSX.Element => {
  return (
    <div className="flex flex-col min-h-[644px] items-start relative bg-[#f6fbff]">
      <header className="flex items-center gap-3 pt-4 pb-[17px] px-4 relative self-stretch w-full flex-[0_0_auto] bg-white border-b [border-bottom-style:solid] border-[#dcebf8]">
        <img
          className="relative w-8 h-8"
          alt="Background"
          src="/figmaAssets/background.svg"
        />

        <div className="inline-flex items-start flex-[0_0_auto] flex-col relative">
          <div className="w-[76.22px] h-[21px] text-[#0f1724] text-lg whitespace-nowrap relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
            FairForm
          </div>
        </div>
      </header>

      <nav className="flex items-start justify-center gap-2 pt-2 pb-[9px] px-2 relative self-stretch w-full flex-[0_0_auto] bg-white border-b [border-bottom-style:solid] border-[#dcebf8]">
        {navigationTabs.map((tab) => (
          <Button
            key={tab.id}
            variant={tab.active ? "default" : "secondary"}
            className={`flex flex-col items-center px-3 py-2.5 relative self-stretch rounded-3xl h-auto ${
              tab.active
                ? "bg-blue-600 text-white"
                : "bg-[#e6f0ff] text-[#0b2140]"
            }`}
          >
            <div className="text-sm text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              {tab.label}
            </div>
          </Button>
        ))}
      </nav>

      <main className="flex flex-col h-[468px] items-start relative self-stretch w-full">
        <div className="flex items-start gap-2 pt-5 pb-4 px-4 self-stretch w-full flex-[0_0_auto] flex-col relative">
          <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
            <h1 className="w-[210.58px] text-[#0f1724] text-[22px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Create your account
            </h1>
          </div>

          <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
            <p className="w-[330px] text-gray-500 text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Save your progress securely to return anytime.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 self-stretch w-full flex-[0_0_auto] flex-col relative">
          <Card className="flex flex-col items-start gap-3 p-[17px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-3xl border border-solid border-[#dcebf8] shadow-[0px_2px_10px_#0000000a]">
            <CardContent className="p-0 w-full">
              <div className="flex items-start gap-1.5 self-stretch w-full flex-[0_0_auto] flex-col relative">
                <div className="flex flex-col items-start pt-0 pb-1.5 px-0 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                    <Label className="w-[85.66px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                      Email address
                    </Label>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-[13px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border border-solid border-[#dcebf8]">
                  <img
                    className="relative flex-[0_0_auto]"
                    alt="Iconify icon"
                    src="/figmaAssets/iconify-icon-5.svg"
                  />

                  <Input
                    defaultValue="name@email.com"
                    className="w-[125.8px] h-[19px] mt-[-1.00px] text-[#0f1724] text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] border-0 p-0 bg-transparent"
                  />
                </div>
              </div>

              <div className="flex items-start gap-1.5 self-stretch w-full flex-[0_0_auto] flex-col relative mt-3">
                <div className="flex flex-col items-start pt-0 pb-1.5 px-0 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                    <Label className="w-[60.17px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                      Password
                    </Label>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-[13px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border border-solid border-[#dcebf8]">
                  <img
                    className="relative flex-[0_0_auto]"
                    alt="Iconify icon"
                    src="/figmaAssets/iconify-icon-4.svg"
                  />

                  <Input
                    type="password"
                    defaultValue="••••••••"
                    className="w-[67.09px] h-[19px] mt-[-1.00px] text-[#0f1724] text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] border-0 p-0 bg-transparent"
                  />
                </div>

                <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                  <div className="w-[156.86px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                    Use at least 8 characters.
                  </div>
                </div>
              </div>

              <Button className="flex flex-col items-center p-3 relative self-stretch w-full flex-[0_0_auto] bg-blue-600 rounded-3xl mt-3 h-auto">
                <div className="w-[111.42px] text-white text-[15px] text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                  Create Account
                </div>
              </Button>

              <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative mt-3">
                <div className="w-[260.81px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                  By continuing, you agree to our Terms and
                  <br />
                  Privacy Policy.
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="w-[186.52px] h-[19px] text-gray-500 text-[15px] text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Already have an account?
            </div>

            <Button
              variant="link"
              className="w-[45.36px] h-[17px] ml-[-2.84e-14px] text-white text-sm text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] p-0 h-auto"
            >
              Sign in
            </Button>
          </div>
        </div>
      </main>

      <footer className="flex items-start justify-center pt-px pb-0 px-0 relative self-stretch w-full flex-[0_0_auto] bg-white border-t [border-top-style:solid] [border-right-style:none] [border-bottom-style:none] [border-left-style:none] border-[#dcebf8]">
        {bottomNavItems.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            className="flex w-[93.75px] items-center gap-1 p-2 self-stretch flex-col relative h-auto"
          >
            <img
              className="relative flex-[0_0_auto]"
              alt="Iconify icon"
              src={item.icon}
            />

            <div className="inline-flex items-start flex-[0_0_auto] flex-col relative">
              <div
                className={`w-auto h-3.5 text-[11px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] ${
                  item.active ? "text-[#0f1724]" : "text-gray-500"
                }`}
              >
                {item.label}
              </div>
            </div>
          </Button>
        ))}
      </footer>
    </div>
  );
};
