package com.kuranrehberi.app

import android.annotation.SuppressLint
import android.app.Activity
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import java.util.Locale

class MainActivity : Activity(), TextToSpeech.OnInitListener {

    private lateinit var webView: WebView
    private var lastBackPressMs: Long = 0L
    private var tts: TextToSpeech? = null
    private var ttsReady: Boolean = false

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Okuma sırasında ekranın kendiliğinden kararmasını önle
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            window.statusBarColor = Color.parseColor("#0F4C3A")
            window.navigationBarColor = Color.parseColor("#0A372A")
        }

        tts = TextToSpeech(this, this)

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#FAF6EE"))
            overScrollMode = WebView.OVER_SCROLL_NEVER
            addJavascriptInterface(MealTtsBridge(), "AndroidMealTTS")
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                databaseEnabled = true
                allowFileAccess = true
                @Suppress("DEPRECATION")
                allowFileAccessFromFileURLs = true
                @Suppress("DEPRECATION")
                allowUniversalAccessFromFileURLs = true
                mediaPlaybackRequiresUserGesture = false
                loadWithOverviewMode = true
                useWideViewPort = true
                builtInZoomControls = false
                displayZoomControls = false
                cacheMode = WebSettings.LOAD_DEFAULT
                mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            }
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                    val url = request?.url?.toString() ?: return false
                    return !url.startsWith("file:///android_asset/")
                }
            }
        }

        setContentView(webView)
        if (savedInstanceState == null) {
            webView.loadUrl("file:///android_asset/www/index.html")
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    @Suppress("DEPRECATION")
    override fun onBackPressed() {
        webView.evaluateJavascript("(function(){ return window.handleAndroidBack ? window.handleAndroidBack() : false; })()") { res ->
            if (res == "true") return@evaluateJavascript
            val now = System.currentTimeMillis()
            if (now - lastBackPressMs < 2000L) {
                finish()
            } else {
                lastBackPressMs = now
                Toast.makeText(this, "Çıkmak için tekrar geri tuşuna basın", Toast.LENGTH_SHORT).show()
            }
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val tr = Locale("tr", "TR")
            tts?.language = tr
            // Cihazda doğal Türkçe erkek/tok ses varsa öncelikle onu seç
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                try {
                    val voices = tts?.voices?.filter { it.locale.language == "tr" } ?: emptyList()
                    val preferred = voices.firstOrNull { v ->
                        val n = v.name.lowercase(Locale.ROOT)
                        (n.contains("male") || n.contains("tr-tr-x-tmc") || n.contains("tr-tr-x-ama") || n.contains("tr-tr-x-efu")) && !v.isNetworkConnectionRequired
                    } ?: voices.firstOrNull { !it.isNetworkConnectionRequired } ?: voices.firstOrNull()
                    if (preferred != null) tts?.voice = preferred
                } catch (_: Exception) {}
            }
            tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                override fun onStart(utteranceId: String?) {}
                override fun onDone(utteranceId: String?) {
                    runOnUiThread {
                        webView.evaluateJavascript("window.onNativeMealTtsDone && window.onNativeMealTtsDone('${utteranceId ?: ""}');", null)
                    }
                }
                @Deprecated("Deprecated in Java")
                override fun onError(utteranceId: String?) {
                    runOnUiThread {
                        webView.evaluateJavascript("window.onNativeMealTtsDone && window.onNativeMealTtsDone('${utteranceId ?: ""}');", null)
                    }
                }
            })
            ttsReady = true
        }
    }

    inner class MealTtsBridge {
        @JavascriptInterface
        fun speak(text: String, uid: String, rate: Float, pitch: Float): Boolean {
            if (!ttsReady || tts == null) return false
            runOnUiThread {
                try {
                    tts?.setSpeechRate(rate.coerceIn(0.6f, 1.5f))
                    tts?.setPitch(pitch.coerceIn(0.6f, 1.3f))
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, uid)
                    } else {
                        @Suppress("DEPRECATION")
                        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null)
                    }
                } catch (_: Exception) {}
            }
            return true
        }

        @JavascriptInterface
        fun stop() {
            runOnUiThread {
                try { tts?.stop() } catch (_: Exception) {}
            }
        }
    }

    override fun onDestroy() {
        try {
            tts?.stop()
            tts?.shutdown()
        } catch (_: Exception) {}
        webView.destroy()
        super.onDestroy()
    }
}
