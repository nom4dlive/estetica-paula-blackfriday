import React from 'react';
import { FileText, ShieldAlert, CheckSquare, Square, AlertCircle, Clock, Stethoscope, CreditCard } from 'lucide-react';

export default function LegalContract({ agreed, setAgreed, error }) {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#FFDF73]" />
          Instrumento Contratual &amp; Regras de Atendimento:
        </label>
        <span className="text-[11px] text-[#FFDF73]/90 font-medium">
          Leitura Obrigatória
        </span>
      </div>

      {/* Contract Scroll Box */}
      <div className="bg-[#05070B] border border-[#D4AF37]/30 rounded-2xl p-4 sm:p-5 max-h-64 overflow-y-auto space-y-3.5 text-xs text-slate-300 leading-relaxed font-sans shadow-inner">
        <div className="border-b border-[#D4AF37]/20 pb-2.5">
          <p className="font-bold text-white text-xs uppercase tracking-wide">
            CONTRATO DE PRESTAÇÃO DE SERVIÇOS ESTÉTICOS — BLACK FRIDAY VIP
          </p>
          <p className="text-[10px] text-[#FFDF73]/80 mt-0.5 font-medium">
            Dra. Paula Feliciano — Estética Facial &amp; Corporal • Protocolos Estéticos Avançados
          </p>
        </div>

        {/* Cláusula 1ª */}
        <div className="bg-[#D4AF37]/10 border-l-2 border-[#D4AF37] p-3 rounded-r-lg space-y-1">
          <p className="font-bold text-[#FFDF73] text-[11px] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            CLÁUSULA 1ª — DO OBJETO E PRAZO DE VALIDADE DO TRATAMENTO (90 DIAS)
          </p>
          <p className="text-[11px] text-slate-200 leading-relaxed">
            O presente instrumento tem por objeto a prestação de serviços estéticos correspondentes ao protocolo promocional selecionado pela CONTRATANTE. A CONTRATANTE dispõe do prazo improrrogável de até <strong className="text-white">90 (noventa) dias corridos</strong>, contados a partir da data de confirmação do pagamento, para realizar integralmente as sessões contratadas, mediante agendamento prévio obrigatório e estritamente <strong className="text-white">sujeito à disponibilidade de horários da agenda da clínica</strong>. Transcorrido o prazo estipulado sem o comparecimento ou solicitação tempestiva de agendamento, as sessões remanescentes expirarão de pleno direito, sem que assista à CONTRATANTE direito a reembolso, estorno ou crédito compensatório.
          </p>
        </div>

        {/* Cláusula 2ª */}
        <div className="bg-[#0A0D16] border-l-2 border-slate-700 p-3 rounded-r-lg space-y-1">
          <p className="font-bold text-slate-200 text-[11px] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#FFDF73] shrink-0" />
            CLÁUSULA 2ª — DA POLÍTICA DE AGENDAMENTO, TOLERÂNCIA E AVISO PRÉVIO
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Visando assegurar a biossegurança, higienização rigorosa e reserva exclusiva de sala e equipamentos, qualquer solicitação de agendamento ou reagendamento de sessão deverá ser formalizada por escrito via WhatsApp oficial da clínica com <strong className="text-white">antecedência mínima de 24 (vinte e quatro) horas úteis</strong>. O não comparecimento no dia e horário agendados, ou o cancelamento fora do prazo de aviso prévio aqui estipulado, implicará a baixa e cômputo automático da sessão correspondente como realizada.
          </p>
        </div>

        {/* Cláusula 3ª */}
        <div className="bg-[#0A0D16] border-l-2 border-slate-700 p-3 rounded-r-lg space-y-1">
          <p className="font-bold text-slate-200 text-[11px] flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5 text-[#FFDF73] shrink-0" />
            CLÁUSULA 3ª — DA AVALIAÇÃO DE ANAMNESE E CONSENTIMENTO INFORMADO
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Previamente ao início da primeira sessão, a CONTRATANTE será submetida a criteriosa avaliação de anamnese e exame físico pela Dra. Paula Feliciano, comprometendo-se a prestar informações fidedignas, completas e atualizadas acerca do seu estado geral de saúde, histórico medicamentoso, alergias e eventuais condições clínicas. Havendo constatação de contraindicação técnica impeditiva ao procedimento contratado, as partes acordarão a conversão do crédito para protocolo estético compatível.
          </p>
        </div>

        {/* Cláusula 4ª */}
        <div className="bg-[#0A0D16] border-l-2 border-slate-700 p-3 rounded-r-lg space-y-1">
          <p className="font-bold text-slate-200 text-[11px] flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#FFDF73] shrink-0" />
            CLÁUSULA 4ª — DA EFETIVAÇÃO DO PAGAMENTO E VALIDADE PROBATÓRIA
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            A vaga e as condições comerciais promocionais do lote VIP ficam formalmente garantidas mediante a confirmação da liquidação do pagamento (à vista via Pix ou parcelamento em até 10 vezes no cartão de crédito). A aceitação deste termo, vinculada à coleta da assinatura digital e ao cálculo do Hash SHA-256 no padrão OpenSign, constitui manifestação expressa de vontade e confere eficácia probatória plena nos termos da MP nº 2.200-2/2001 e da Lei Federal nº 14.063/2020.
          </p>
        </div>
      </div>

      {/* Mandatory Checkbox */}
      <div
        onClick={() => setAgreed(!agreed)}
        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 select-none ${
          agreed
            ? 'bg-[#151206]/80 border-[#D4AF37] ring-1 ring-[#D4AF37]/50'
            : error
            ? 'bg-red-950/20 border-red-500'
            : 'bg-[#0A0D16] border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
        }`}
      >
        <button
          type="button"
          className="mt-0.5 text-[#FFDF73] focus:outline-none"
        >
          {agreed ? (
            <CheckSquare className="w-5 h-5 fill-[#D4AF37] text-black" />
          ) : (
            <Square className="w-5 h-5 text-slate-500" />
          )}
        </button>

        <div className="text-xs text-slate-200 leading-snug">
          <p className="font-semibold text-white">
            Li e concordo expressamente com todas as cláusulas do contrato da Black Friday VIP.
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Declaro ciência do prazo improrrogável de 90 dias para realização das sessões e da necessidade de aviso prévio de 24 horas para reagendamentos.
          </p>
        </div>
      </div>

      {error && (
        <p className="text-[11px] text-red-400 flex items-center gap-1 pl-1">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}
