"use client";

import { useState } from "react";
import { BrandMark, Icon } from "@/components/Icons";
import { AlertsButton } from "@/components/AlertsButton";
import { InstallHelpDialog } from "@/components/InstallHelpDialog";
import { useToast } from "@/components/providers/ToastProvider";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

type HeaderProps = {
  budget: number;
  expenses: number;
};

export function Header({ budget, expenses }: HeaderProps) {
  const { canPrompt, installed, isIOS, promptInstall } = useInstallPrompt();
  const { pushToast } = useToast();
  const [helpOpen, setHelpOpen] = useState(false);

  const handleInstall = async () => {
    if (canPrompt) {
      const result = await promptInstall();
      if (result === "accepted") {
        pushToast({
          variant: "success",
          icon: "download",
          title: "Bolsillo se instaló",
          description: "Ya puedes abrirlo desde tu pantalla de inicio.",
        });
      }
      return;
    }
    setHelpOpen(true);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="#inicio" aria-label="Bolsillo, ir al inicio">
          <BrandMark size={25} />
          <span className="brand-name">Bolsillo</span>
        </a>

        <div className="header-actions">
          <AlertsButton expenses={expenses} budget={budget} />
          {!installed ? (
            <button
              type="button"
              className="header-button header-button--install"
              onClick={handleInstall}
              aria-label="Instalar Bolsillo"
              title="Instalar Bolsillo"
            >
              <Icon name="download" size={16} />
              <span className="header-button-label">Instalar</span>
            </button>
          ) : null}
        </div>
      </div>
      <InstallHelpDialog open={helpOpen} isIOS={isIOS} onClose={() => setHelpOpen(false)} />
    </header>
  );
}
