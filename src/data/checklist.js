export const checklist = [
  {
    categoryId: "eksterior",
    categoryName: "Eksterior",
    questions: [
      {
        id: "cat_body",
        text: "Apakah ada perbedaan warna cat pada body mobil?",
        hint: "Periksa di bawah sinar matahari untuk melihat perbedaan warna (belang).",
        options: [
          { label: "✅ Mulus & seragam", value: "normal", score: 10 },
          { label: "⚠️ Sedikit belang di bumper", value: "minor", score: 6 },
          { label: "❌ Banyak belang / cat kusam", value: "major", score: 2 },
        ]
      },
      {
        id: "panel_gap",
        text: "Bagaimana kondisi celah antar panel (pintu, kap mesin, bagasi)?",
        hint: "Celah yang tidak rata bisa mengindikasikan mobil pernah tabrakan.",
        options: [
          { label: "✅ Rata & presisi", value: "normal", score: 10 },
          { label: "⚠️ Sedikit tidak rata", value: "minor", score: 5 },
          { label: "❌ Miring / renggang parah", value: "major", score: 0 },
        ]
      }
    ]
  },
  {
    categoryId: "interior",
    categoryName: "Interior",
    questions: [
      {
        id: "dashboard",
        text: "Apakah ada retak atau cacat pada dashboard dan panel instrumen?",
        hint: "Periksa juga fungsi tombol-tombol dasar, apakah AC menyala dingin?",
        options: [
          { label: "✅ Utuh & fungsi normal", value: "normal", score: 10 },
          { label: "⚠️ Ada goresan/kusam", value: "minor", score: 6 },
          { label: "❌ Retak parah / AC mati", value: "major", score: 2 },
        ]
      },
      {
        id: "bau_interior",
        text: "Apakah tercium bau tidak sedap atau apek di dalam kabin?",
        hint: "Bau apek menyengat bisa menjadi tanda mobil pernah terendam banjir.",
        options: [
          { label: "✅ Wangi / Netral", value: "normal", score: 10 },
          { label: "⚠️ Bau rokok / kusam", value: "minor", score: 5 },
          { label: "❌ Bau apek / lumpur (banjir)", value: "major", score: 0 },
        ]
      }
    ]
  },
  {
    categoryId: "mesin",
    categoryName: "Mesin",
    questions: [
      {
        id: "suara_mesin",
        text: "Nyalakan mesin. Apakah suara mesin terdengar halus?",
        hint: "Dengarkan apakah ada suara kasar, mendesis, atau ketukan logam berlebih.",
        options: [
          { label: "✅ Halus & konstan", value: "normal", score: 10 },
          { label: "⚠️ Agak kasar saat dingin", value: "minor", score: 6 },
          { label: "❌ Suara ketukan keras/bising", value: "major", score: 0 },
        ]
      },
      {
        id: "kebocoran_oli",
        text: "Lihat di bawah kolong atau blok mesin, apakah ada rembesan oli?",
        hint: "Oli yang basah atau menetes menandakan seal mesin bocor.",
        options: [
          { label: "✅ Kering & bersih", value: "normal", score: 10 },
          { label: "⚠️ Rembesan tipis (debu basah)", value: "minor", score: 5 },
          { label: "❌ Basah & menetes", value: "major", score: 0 },
        ]
      }
    ]
  }
];

export const flattenChecklist = () => {
  const steps = [];
  checklist.forEach((category, catIdx) => {
    category.questions.forEach((q, qIdx) => {
      steps.push({
        ...q,
        categoryId: category.categoryId,
        categoryName: category.categoryName,
        totalInCat: category.questions.length,
        currentInCat: qIdx + 1,
        globalStep: steps.length + 1
      });
    });
  });
  return steps;
};
