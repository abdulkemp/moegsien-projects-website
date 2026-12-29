export const FILE_RULES = {
  extensions: [
    "pdf",
    "jpg",
    "jpeg",
    "png",
    "webp",
    "dwg",
    "dxf",
    "step",
    "stp",
    "igs",
    "iges",
    "doc",
    "docx",
  ],
  maxFiles: 5,
  maxTotalBytes: 10 * 1024 * 1024, // 10 MB total
};

export const enquiryTypes = [
  "General engineering",
  "Milling",
  "Lathe machining",
  "Welding and fabrication",
  "Custom manufacturing",
  "Repairs and maintenance",
  "Not sure yet",
];

export function emptyEnquiry() {
  return {
    fullName: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    description: "",
    material: "",
    quantity: "",
    _gotcha: "",
  };
}

export function summarise(values, files) {
  const lines = [
    `Name: ${values.fullName || "-"}`,
    `Company: ${values.company || "-"}`,
    `Email: ${values.email || "-"}`,
    `Phone: ${values.phone || "-"}`,
    `Type: ${values.type || "-"}`,
    `Description: ${values.description || "-"}`,
    `Material: ${values.material || "-"}`,
    `Quantity: ${values.quantity || "-"}`,
  ];
  if (files.length) {
    lines.push(`Files: ${files.map((f) => f.name).join(", ")}`);
  }
  return lines.join("\n");
}

export function validate(values, files) {
  const errors = {};

  if (!values.fullName?.trim())
    errors.fullName = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email || ""))
    errors.email = "Please enter a valid email address.";
  if (!values.phone?.trim()) errors.phone = "Please enter a contact number.";
  if (!values.type) errors.type = "Please choose an enquiry type.";
  if (!values.description?.trim())
    errors.description = "Please describe your project.";

  const fileErrors = [];

  if (files.length > FILE_RULES.maxFiles) {
    fileErrors.push(`You can attach up to ${FILE_RULES.maxFiles} files.`);
  }

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  if (totalBytes > FILE_RULES.maxTotalBytes) {
    fileErrors.push("Total file size must be under 10 MB.");
  }

  const badFile = files.find((f) => {
    const ext = f.name.split(".").pop()?.toLowerCase();
    return !FILE_RULES.extensions.includes(ext);
  });
  if (badFile) {
    fileErrors.push(`"${badFile.name}" is not an accepted file type.`);
  }

  // sendm8 single file limit is 5 MB[citation:1]
  const tooBig = files.find((f) => f.size > 5 * 1024 * 1024);
  if (tooBig) {
    fileErrors.push(`"${tooBig.name}" exceeds the 5 MB per-file limit.`);
  }

  if (fileErrors.length) errors.files = fileErrors.join(" ");

  return errors;
}

export async function sendEnquiry(endpoint, values, files) {
  const formData = new FormData();

  // Text fields (skip honeypot and empty values)
  Object.entries(values).forEach(([key, value]) => {
    if (key === "_honey" || value == null || value === "") return;
    formData.append(key, value);
  });

  // sendm8 special fields: reply-to and subject[citation:1]
  formData.append("_replyto", values.email);
  formData.append("_subject", `Quote request: ${values.type}`);

  // Files: sendm8 accepts multiple files under the same field name
  files.forEach((file) => {
    formData.append("attachment", file, file.name);
  });

  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type; browser adds multipart boundary automatically
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    let detail = "";
    try {
      const data = await response.json();
      detail = data?.error || data?.message || "";
    } catch {
      // ignore parse errors
    }
    throw new Error(
      detail ||
        `Sending failed (HTTP ${response.status}). Please try again or contact us directly.`,
    );
  }

  return true;
}
