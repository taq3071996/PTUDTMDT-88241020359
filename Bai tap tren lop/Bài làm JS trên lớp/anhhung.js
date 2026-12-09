/*
const screen = document.getElementById("game-screen");
screen.innerHTML += "Nội dung";
*/
// Thông tin nhân vật
const name = "TruongAnhQuan";
const mssv = 88242020348;

document.write(
    "Tôi tên là " + name +
    " - MSSV: " + mssv +
    " sẽ quyết tâm trở thành 1 anh hùng JS"
);

// Khởi tạo nhân vật
let level = 1;
let xp = 0;
let skillPoints = 5;

// Lên cấp
level++;
xp = 150 * (level - 1) + 200;

// Cộng điểm kỹ năng
skillPoints = skillPoints + xp / 10;

document.write("<br><br>" + name + " sẽ là Anh Hùng JavaScript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);
document.write("<br>XP hiện tại: " + xp);
document.write("<br>Skill Points hiện tại: " + skillPoints);

// Tính chỉ số
let strength = 0.6 * skillPoints + 0.1 * xp;
let agility = 0.2 * skillPoints + 0.2 * xp;
let intel = 0.2 * skillPoints + 10 * level;

// Hiển thị chỉ số ban đầu
document.write("<br><br>=== THÔNG TIN NHÂN VẬT ===");
document.write("<br>Strength: " + Math.round(strength));
document.write("<br>Agility: " + Math.round(agility));
document.write("<br>Intelligence: " + Math.round(intel));

// Nhận thưởng XP
document.write("<br><br>LEVEL UP! Chúc mừng bạn nhận thêm 200 XP!");

xp += 200;

// Cập nhật lại chỉ số sau khi tăng XP
strength = 0.6 * skillPoints + 0.1 * xp;
agility = 0.2 * skillPoints + 0.2 * xp;
intel = 0.2 * skillPoints + 10 * level;

// Mini game trí nhớ
const tenNhap = prompt("Bạn tên gì?", "");

if (
    tenNhap &&
    name.toLowerCase().replaceAll(" ", "") ===
    tenNhap.toLowerCase().replaceAll(" ", "")
) {
    document.write("<br><br>✅ Chính xác! Bạn có trí nhớ rất tốt!");
    document.write("<br>Intel +5");
    intel += 5;
} else {
    document.write("<br><br>❌ Tệ thật! Tên chính mình mà không nhớ sao?!");
    document.write("<br>Intel -5");
    intel -= 5;
}

// Hiển thị chỉ số cuối cùng
document.write("<br><br>=== CHỈ SỐ CUỐI CÙNG ===");
document.write("<br>Level: " + level);
document.write("<br>XP: " + xp);
document.write("<br>Strength: " + Math.round(strength));
document.write("<br>Agility: " + Math.round(agility));
document.write("<br>Intelligence: " + Math.round(intel));

//
luachon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
phancap = "";
switch (luachon) {
    case "a":
        phancap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;
    case "b":
        phancap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;
    case "c":
        phancap = "Thợ Săn";
        strength -= 15;
        agility += 15;
        break;
}
document.write("<br><br>=== PHÂN CẤP ĐÃ CHỌN ===");
document.write("<br>" + phancap);

level += 2;

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +700");

xp += 700;

document.write("<br>XP hiện tại: " + xp);

document.write("<br>Strength: " + Math.round(strength));
document.write("<br>Agility: " + Math.round(agility));
document.write("<br>Intelligence: " + Math.round(intel));

/* =====================================
   CHUẨN BỊ CHIẾN ĐẤU
===================================== */

document.write("<br><br>=== TRẬN CHIẾN BẮT ĐẦU ===");

// Giới hạn xác suất hợp lý
const dodgeRate = Math.min(agility, 90);
const critRate = Math.min(intel, 50);

// Máu nhân vật
let health = level * 150;

// Thông số Rồng Già
let dragonHealth = 600;
let dragonStr = 100;
let dragonAgi = 15;
let dragonInt = 30;

document.write("<br>Máu Anh Hùng: " + health);
document.write("<br>Máu Rồng Già: " + dragonHealth);

/* =====================================
   CHIẾN ĐẤU
===================================== */

let gameContinue = true;
let turn = 1;

while (gameContinue && turn <= 50) {

    document.write("<br><br>===== LƯỢT " + turn + " =====");

    /* -------------------
       ANH HÙNG TẤN CÔNG
    ------------------- */

    let heroHit = Math.random() * 100 > dragonAgi;

    if (heroHit) {

        let damage = strength;

        let heroCritical = Math.random() * 100 < critRate;

        if (heroCritical) {
            damage *= 2;
            document.write("<br>💥 CHÍ MẠNG!");
        }

        dragonHealth -= damage;

        dragonHealth = Math.max(dragonHealth, 0);

        document.write(
            "<br>⚔️ Anh Hùng gây " +
            Math.round(damage) +
            " sát thương cho Rồng!"
        );

    } else {

        document.write(
            "<br>❌ XÍ HỤT! Rồng né được đòn tấn công!"
        );

    }

    document.write(
        "<br>🐉 Máu Rồng còn lại: " +
        Math.round(dragonHealth)
    );

    /* -------------------
       KIỂM TRA THẮNG
    ------------------- */

    if (dragonHealth <= 0) {

        document.write(
            "<br><br>🏆 CHIẾN THẮNG! Rồng đã bị đánh bại!"
        );

        gameContinue = false;
        break;
    }

    /* -------------------
       RỒNG TẤN CÔNG
    ------------------- */

    let dragonHit =
        Math.random() * 100 > dodgeRate;

    if (dragonHit) {

        let damage = dragonStr;

        let dragonCritical =
            Math.random() * 100 <
            Math.min(dragonInt, 50);

        if (dragonCritical) {

            damage *= 2;

            document.write(
                "<br>🔥 RỒNG CHÍ MẠNG!"
            );
        }

        health -= damage;

        health = Math.max(health, 0);

        document.write(
            "<br>🐲 Rồng gây " +
            Math.round(damage) +
            " sát thương cho bạn!"
        );

    } else {

        document.write(
            "<br>🏃 Bạn đã né được đòn tấn công của Rồng!"
        );
    }

    document.write(
        "<br>❤️ Máu Anh Hùng còn lại: " +
        Math.round(health)
    );

    /* -------------------
       KIỂM TRA THUA
    ------------------- */

    if (health <= 0) {

        document.write(
            "<br><br>☠️ THẤT BẠI! Bạn đã bị Rồng đánh bại!"
        );

        gameContinue = false;
        break;
    }

    turn++;
}

/* =====================================
   HẾT LƯỢT NHƯNG CHƯA PHÂN THẮNG BẠI
===================================== */

if (turn > 50 && dragonHealth > 0 && health > 0) {

    document.write(
        "<br><br>⏰ Trận chiến kéo dài quá lâu. Kết quả hòa!"
    );
}

/* =====================================
   THỐNG KÊ CUỐI TRẬN
===================================== */

document.write("<br><br>=== THỐNG KÊ CUỐI TRẬN ===");
document.write("<br>Level: " + level);
document.write("<br>HP còn lại: " + Math.round(health));
document.write("<br>Máu Rồng còn lại: " + Math.round(dragonHealth));
document.write("<br>Strength: " + Math.round(strength));
document.write("<br>Agility: " + Math.round(agility));
document.write("<br>Intelligence: " + Math.round(intel));
