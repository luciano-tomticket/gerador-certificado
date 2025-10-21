import { Component } from '@angular/core';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { FormsModule, NgModel } from '@angular/forms';
import { NgStyle, NgClass } from '@angular/common';
import { Certificado } from '../../interfaces/certificado';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule, NgStyle, NgClass],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css'
})
export class CertificadoForm {
  atividade: string = '';

  certificado: Certificado = {
    nome: '',
    atividades: []
  };

  campoInvalido(control: NgModel) {
    return control.invalid && control.touched;
  }

  formInvalido() {
    return this.certificado.nome.trim().length === 0 || this.certificado.atividades.length === 0;
  }

  adicionarAtividade() {
    const atividadeTrimmed = this.atividade.trim();
    if (atividadeTrimmed.length > 0) {
      this.certificado.atividades.push(atividadeTrimmed);
      this.atividade = '';
    }
  }

  excluirAtividade(index: number) {
    this.certificado.atividades.splice(index, 1);
  }

  submit() {
    console.log('Certificado gerado para:', this.certificado.nome);
    console.log('Atividades:', this.certificado.atividades);
  }
}
