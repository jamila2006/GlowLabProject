using GlowLabWebUI.Models;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

using Microsoft.AspNetCore.Mvc;

namespace GlowLabWebUI.Controllers
{
    public class HomeController : Controller
    {
        // 1. Ana Səhifə (Index)
        public IActionResult Index()
        {
            return View();
        }

        // 2. Mağaza Səhifəsi (Shop)
        public IActionResult Shop()
        {
            return View();
        }

        // 3. Haqqımızda (About)
        public IActionResult About()
        {
            return View();
        }

        // 4. Əlaqə (Contact)
        public IActionResult Contact()
        {
            return View();
        }

        // 5. Dəri Analizi Quizi (SkinQuiz)
        

        // 7. Sifarişi Rəsmiləşdirmə (Checkout)
        public IActionResult Checkout()
        {
            return View();
        }

        public IActionResult SkinQuiz()
        {
            return View("skin-quiz");
        }

        public IActionResult ProductDetail()
        {
            return View("product-detail");
        }

        public IActionResult TrackOrder()
        {
            return View("track-order");
        }

        // 9. Profil (Profile)
        public IActionResult Profile()
        {
            return View();
        }
    }
}
