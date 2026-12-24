import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { submitRfq } from "@/lib/rfq-submission.functions";
import { rfqAccepts } from "@/lib/rfq-submission";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buyerTypes, categories } from "@/data/catalog";
import { useT, useLang } from "@/lib/i18n";

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

type Variant = "product" | "bom" | "custom" | "project" | "distributor" | "general";

const accepts = rfqAccepts;

export function RfqForm({
  variant = "product",
  submitLabel,
  presetProducts,
}: {
  variant?: Variant;
  submitLabel?: string | undefined;
  presetProducts?: string | undefined;
}) {
  const t = useT();
  const [fileNames, setFileNames] = useState<string[]>([]);
  const { lang } = useLang();
  const save = useServerFn(submitRfq);
  const mutation = useMutation({ mutationFn: save });
  const locked = useRef(false);
  const sending = mutation.isPending;
  const messages = {
    de: {
      error:
        "Die Anfrage konnte nicht gespeichert werden. Bitte versuche es erneut; deine Angaben bleiben erhalten.",
      success: "Deine Anfrage wurde gespeichert.",
      limits: "Maximal 10 Dateien, 10 MB pro Datei und insgesamt 20 MB.",
    },
    en: {
      error: "Your request could not be saved. Please try again; your entries are preserved.",
      success: "Your request has been saved.",
      limits: "Up to 10 files, 10 MB per file and 20 MB in total.",
    },
    zh: {
      error: "需求无法保存，请重试；填写的信息将保留。",
      success: "您的需求已保存。",
      limits: "最多10个文件，单个10 MB，总计20 MB。",
    },
  }[lang];
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (locked.current) return;
    locked.current = true;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("variant", variant);
    data.set("language", lang);
    try {
      const result = await mutation.mutateAsync({ data });
      if (!result.ok) {
        toast.error(messages.error);
        return;
      }
      form.reset();
      setFileNames([]);
      toast.success(messages.success);
    } catch {
      toast.error(messages.error);
    } finally {
      locked.current = false;
    }
  };

  const selectClass =
    "h-9 w-full border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div hidden aria-hidden="true">
        <input name="trap" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <p className="eyebrow mb-3">{t("Contact", "联系方式")}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("Full name", "姓名")}>
            <Input name="name" required maxLength={100} />
          </Field>
          <Field label={t("Company", "公司名称")}>
            <Input name="company" required maxLength={120} />
          </Field>
          <Field label={t("Business email", "企业邮箱")}>
            <Input name="email" type="email" required maxLength={160} />
          </Field>
          <Field label={t("Phone / WhatsApp / WeChat", "电话 / WhatsApp / 微信")}>
            <Input name="phone" maxLength={60} />
          </Field>
          <Field label={t("Country", "国家")}>
            <Input name="country" required maxLength={80} />
          </Field>
          <Field label={t("Website", "网站")}>
            <Input name="website" maxLength={160} placeholder={t("Optional", "选填")} />
          </Field>
        </div>
      </div>

      {variant !== "general" && (
        <div>
          <p className="eyebrow mb-3">{t("Buyer profile", "采购方信息")}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("Buyer type", "采购类型")}>
              <select name="buyerType" className={selectClass} defaultValue="">
                <option value="" disabled>
                  {t("Select")}
                </option>
                {buyerTypes.map((b) => (
                  <option key={b} value={b}>
                    {t(b)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("Target market", "目标市场")}>
              <Input name="market" maxLength={120} placeholder={t("Optional", "选填")} />
            </Field>
          </div>
        </div>
      )}

      {(variant === "product" || variant === "custom" || variant === "project") && (
        <div>
          <p className="eyebrow mb-3">{t("Requirement", "需求参数")}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label={t("Product category", "产品类别")}>
              <select name="category" className={selectClass} defaultValue="">
                <option value="">{t("Select", "请选择")}</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.short}>
                    {t(c.short)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("Diameter", "直径")}>
              <Input name="diameter" placeholder={t("e.g. M20")} maxLength={40} />
            </Field>
            <Field label={t("Length", "长度")}>
              <Input name="length" maxLength={40} />
            </Field>
            <Field label={t("Thread", "螺纹")}>
              <Input name="thread" maxLength={40} />
            </Field>
            <Field label={t("Grade", "强度等级")}>
              <Input name="grade" placeholder={t("e.g. 10.9")} maxLength={40} />
            </Field>
            <Field label={t("Material", "材质")}>
              <Input name="material" maxLength={60} />
            </Field>
            <Field label={t("Surface treatment", "表面处理")}>
              <Input name="surface" maxLength={60} />
            </Field>
            <Field label={t("Standard / drawing", "标准 / 图纸")}>
              <Input
                name="standard"
                placeholder={t("DIN / ISO / GB / drawing", "DIN / ISO / GB / 图纸")}
                maxLength={60}
              />
            </Field>
            <Field label={t("Quantity", "数量")}>
              <Input name="quantity" maxLength={40} />
            </Field>
            <Field label={t("Annual volume", "年度用量")}>
              <Input name="annual" maxLength={40} placeholder={t("Optional", "选填")} />
            </Field>
            <Field label={t("Target delivery", "交期要求")}>
              <Input name="delivery" maxLength={60} placeholder={t("Optional", "选填")} />
            </Field>
            <Field label={t("Application / industry", "应用 / 行业")}>
              <Input name="application" maxLength={120} placeholder={t("Optional", "选填")} />
            </Field>
          </div>
        </div>
      )}

      {variant === "distributor" && (
        <div>
          <p className="eyebrow mb-3">{t("Distribution profile", "经销信息")}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("Markets covered", "覆盖市场")}>
              <Input name="markets" maxLength={160} />
            </Field>
            <Field label={t("Years in business", "经营年限")}>
              <Input name="years" maxLength={20} />
            </Field>
            <Field label={t("Existing fastener business", "现有紧固件业务")}>
              <Input name="existing" maxLength={160} />
            </Field>
            <Field label={t("Customer types", "客户类型")}>
              <Input name="customers" maxLength={160} />
            </Field>
            <Field label={t("Products sold", "销售产品")}>
              <Input name="productsSold" maxLength={160} />
            </Field>
            <Field label={t("Warehouses", "仓库")}>
              <Input name="warehouses" maxLength={120} />
            </Field>
            <Field label={t("Sales channels", "销售渠道")}>
              <Input name="channels" maxLength={160} />
            </Field>
            <Field label={t("Estimated annual purchase", "预计年采购额")}>
              <Input name="annualPurchase" maxLength={80} />
            </Field>
            <Field label={t("Product interests", "感兴趣的产品")}>
              <Input name="interests" maxLength={160} />
            </Field>
            <Field label={t("Target cooperation date", "计划合作时间")}>
              <Input name="coopDate" maxLength={60} />
            </Field>
          </div>
        </div>
      )}

      <div>
        <p className="eyebrow mb-3">{t("Details & files", "详细说明与附件")}</p>
        <div className="space-y-4">
          <Field label={t("Requirement description", "需求描述")}>
            <Textarea
              name="message"
              rows={5}
              maxLength={2000}
              defaultValue={presetProducts}
              placeholder={t(
                "Product list, specifications, application, project background...",
                "产品清单、规格、应用场景、项目背景……",
              )}
            />
          </Field>
          <Field
            label={
              variant === "bom"
                ? t("Upload BOM (XLS, XLSX, CSV, PDF)", "上传 BOM 清单 (XLS, XLSX, CSV, PDF)")
                : variant === "custom"
                  ? t(
                      "Upload drawing (PDF, DWG, DXF, STEP, STP, JPG, PNG, XLSX)",
                      "上传图纸 (PDF, DWG, DXF, STEP, STP, JPG, PNG, XLSX)",
                    )
                  : t("Attachments (RFQ, BOM, drawing, image)", "附件（询价单、BOM、图纸、图片）")
            }
          >
            <label className="relative flex min-h-9 min-w-0 cursor-pointer items-center gap-3 border border-input bg-background px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-ring">
              <span className="shrink-0 bg-secondary px-3 py-1 text-xs font-medium">
                {t("Choose files", "选择文件")}
              </span>
              <span className="min-w-0 truncate text-xs text-muted-foreground">
                {fileNames.length ? fileNames.join(", ") : t("No files selected", "未选择文件")}
              </span>
              <input
                type="file"
                name="files"
                aria-label={t("Choose files", "选择文件")}
                multiple
                accept={accepts[variant]}
                onChange={(e) =>
                  setFileNames(
                    Array.from(e.target.files ?? [])
                      .map((f) => f.name)
                      .slice(0, 10),
                  )
                }
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
          </Field>
          <p className="text-xs text-muted-foreground">{messages.limits}</p>
          {fileNames.length > 0 && (
            <ul className="spec-value space-y-1 text-xs text-muted-foreground">
              {fileNames.map((n) => (
                <li key={n}>· {n}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Button type="submit" size="lg" disabled={sending}>
        {sending ? t("Sending...", "发送中…") : (submitLabel ?? t("Submit RFQ", "提交询价"))}
      </Button>
      <p className="text-xs text-muted-foreground">
        {t(
          "Technical fields are optional — provide what you have and our engineering team will clarify the rest during review.",
          "技术参数为选填项——请提供您已知的信息，其余内容我们的工程团队会在评审时与您确认。",
        )}
      </p>
    </form>
  );
}
