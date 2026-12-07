"use client";

import { Icon } from "@/components/Icons";
import { Modal } from "@/components/Modal";

type InstallHelpDialogProps = {
  open: boolean;
  isIOS: boolean;
  onClose: () => void;
};

export function InstallHelpDialog({ open, isIOS, onClose }: InstallHelpDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Instalar Bolsillo"
      icon={<Icon name="download" size={19} />}
      footer={
        <button type="button" className="button button--primary button--full" onClick={onClose}>
          Entendido
        </button>
      }
    >
      <p className="modal-copy">
        {isIOS
          ? "En Safari, toca Compartir y elige “Añadir a pantalla de inicio”."
          : "Abre el menú del navegador y elige “Instalar Bolsillo” o “Añadir a pantalla principal”."}
      </p>
    </Modal>
  );
}
